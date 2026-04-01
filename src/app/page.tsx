import { Hero } from "@/components/landing/Hero";
import { RepoInput } from "@/components/landing/RepoInput";
import { Features } from "@/components/landing/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pointer-events-none" />
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Hero />
          </div>
        </section>

        {/* Input Section */}
        <section className="pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            <RepoInput />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 border-t border-slate-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-200 mb-8 text-center">
              Why Monitor AI Code?
            </h2>
            <Features />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-slate-800">
          <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
            <p>Built for developers navigating the AI coding era</p>
            <p className="mt-2">
              Based on 2026 research: Veracode, GitClear, DORA reports
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
