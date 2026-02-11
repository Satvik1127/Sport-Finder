import Navbar from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-emerald-500/30">
      <Navbar />
      <main className="pt-16 min-h-screen">
        {children}
      </main>
      <footer className="py-8 bg-black/40 border-t border-white/5 text-center text-gray-500 text-sm">
        <div className="container mx-auto">
          <p>© 2026 SportsFinder. Discover. Register. Play.</p>
        </div>
      </footer>
    </div>
  );
}
