import Motion from "@/components/Motion";
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" tabIndex={-1}>
      <Motion />
      {children}
    </main>
  );
}
