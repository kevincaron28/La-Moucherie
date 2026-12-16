import { Prisma, PrismaClient } from "@prisma/client";

// Neon suspends the database compute after a few idle minutes. The first
// query after that has to wait for the compute to wake, and with Prisma's
// default 5 s connect timeout that wait sometimes loses: the shop, hatch and
// home pages then render an error page with P1001 "Can't reach database
// server" or P1017 "Server has closed the connection". Two changes fix it:
//
// 1. A longer connect and pool wait on the runtime connection string, so a
//    cold start has time to finish.
// 2. A short retry on connection errors, so one failed wake-up does not
//    become an error page.

const CONNECT_TIMEOUT_SECONDS = "15";
const POOL_TIMEOUT_SECONDS = "15";

// Waits between attempts: 3 retries after the first try.
const RETRY_DELAYS_MS = [500, 1500, 3000];

// Operations that only read, so running them twice is harmless.
const READ_OPERATIONS = new Set([
  "findUnique",
  "findUniqueOrThrow",
  "findFirst",
  "findFirstOrThrow",
  "findMany",
  "count",
  "aggregate",
  "groupBy",
]);

/** Adds connect_timeout and pool_timeout to the URL unless it already sets them. */
function withConnectTimeouts(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.has("connect_timeout")) {
      parsed.searchParams.set("connect_timeout", CONNECT_TIMEOUT_SECONDS);
    }
    if (!parsed.searchParams.has("pool_timeout")) {
      parsed.searchParams.set("pool_timeout", POOL_TIMEOUT_SECONDS);
    }
    return parsed.toString();
  } catch {
    // Leave an unparseable URL to Prisma, which reports it clearly.
    return undefined;
  }
}

/**
 * "never-ran": no connection was made, so the query never reached the
 * database and any operation is safe to retry.
 * "maybe-ran": the connection dropped or timed out mid-request, so only
 * reads are retried (a write might already have been applied).
 */
function connectionFailure(err: unknown): "never-ran" | "maybe-ran" | null {
  if (err instanceof Prisma.PrismaClientInitializationError) return "never-ran";
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P1001") return "never-ran";
    if (err.code === "P1002" || err.code === "P1017") return "maybe-ran";
  }
  return null;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createPrismaClient() {
  const datasourceUrl = withConnectTimeouts(process.env.DATABASE_URL);
  const base = new PrismaClient({
    ...(datasourceUrl ? { datasourceUrl } : {}),
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

  return base.$extends({
    name: "retry-while-database-wakes",
    query: {
      async $allOperations({ operation, args, query }) {
        for (let attempt = 0; ; attempt++) {
          try {
            return await query(args);
          } catch (err) {
            const failure = connectionFailure(err);
            const retryable =
              failure === "never-ran" ||
              (failure === "maybe-ran" && READ_OPERATIONS.has(operation));
            if (!retryable || attempt >= RETRY_DELAYS_MS.length) throw err;
            console.warn(
              `[prisma] ${operation} hit a database connection error, retrying (${attempt + 1}/${RETRY_DELAYS_MS.length})`,
            );
            await sleep(RETRY_DELAYS_MS[attempt]);
          }
        }
      },
    },
  });
}

type ExtendedPrismaClient = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as unknown as {
  prisma: ExtendedPrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
