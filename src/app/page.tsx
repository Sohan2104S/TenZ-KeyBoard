import Navbar from "@/components/Navbar";
import ScrollContainer from "@/components/ScrollContainer"; // We need to wrap scroll tracking in a client component.

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent-primary">
      <Navbar />
      <ScrollContainer />
    </main>
  );
}
