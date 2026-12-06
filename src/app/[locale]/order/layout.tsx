import type { Metadata } from "next";

// Per-user or per-session screens with no publisher content: never indexed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
