import { AdHead } from "@/components/AdHead";

// Public content: the AdSense loader goes in <head> (see AdHead).
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdHead />
      {children}
    </>
  );
}
