import { Zap, Shield, Target, Users, TrendingUp, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="hero-gradient text-white">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-7 h-7" />
            <span className="text-xl font-bold tracking-tight">SalesObjectionMap AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="https://watsonbuilds.ai" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WatsonBuilds</a>
          </nav>
        </div>

        {/* Hero */}
        <div className="max-w-4xl mx-auto px-4 pt-16 pb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-sm font-medium mb-6 backdrop-blur-sm">
            <Target className="w-4 h-4" />
            AI-Powered Objection Mapping
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Anticipate Every Objection.<br />Close More Deals.
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Paste your product pitch, select your buyer personas, and instantly get an
            AI-generated objection map with rebuttal frameworks, persona-specific angles,
            and deal risk signals.
          </p>
          <Link
            href="/map"
            className="inline-flex items-center gap-2 bg-white text-orange-700 font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Zap className="w-5 h-5" />
            Build Your Objection Map — Free
          </Link>
        </div>
      </header>

      {/* How it works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">How it works</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          Three simple steps to go from a pitch to a battle-ready objection map.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Paste Your Pitch",
              desc: "Drop in your product value prop, pitch deck script, or one-liner. Add pricing context or known objections if you have them.",
            },
            {
              step: "2",
              title: "Pick Your Buyers",
              desc: "Select the buyer personas you're selling to — CFO, CTO, VP Engineering, PM, CEO, Operations — and your target industry.",
            },
            {
              step: "3",
              title: "Get Your Battle Map",
              desc: "Receive a full objection map with Acknowledge→Reframe→Evidence→Ask rebuttals, persona angles, risk signals, and a talk track.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="relative bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="absolute -top-4 -left-2 bg-orange-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-md">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mt-4 mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Everything you need to close</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Comprehensive objection intelligence designed for AE&apos;s, SDR&apos;s, and sales leaders.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Objection Map", desc: "Every objection categorized with severity ratings and a structured Acknowledge → Reframe → Evidence → Ask rebuttal framework." },
              { icon: Users, title: "Persona Angles", desc: "Tailored messaging for each buyer — CFO, CTO, VP Engineering, PM, CEO, and Operations with their top concerns and winning angles." },
              { icon: TrendingUp, title: "Deal Risk Signals", desc: "Trap-door indicators that reveal when a deal is slipping, with specific recovery moves for each signal." },
              { icon: MessageSquare, title: "Talk Track", desc: "A quick-reference card of bite-sized talking points you can use live on calls without skipping a beat." },
              { icon: Target, title: "Industry Aware", desc: "Objection analysis tuned for SaaS, Enterprise, SMB, Consumer, or Consulting sales motions." },
              { icon: Zap, title: "Instant Generation", desc: "Powered by Gemini AI — get your full objection map in under 15 seconds. Copy to clipboard and share with your team." },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>SalesObjectionMap AI</span>
          </div>
          <div className="flex items-center gap-4">
            <p>Built with Next.js, Tailwind CSS, and Gemini AI.</p>
            <a href="https://watsonbuilds.ai" target="_blank" rel="noopener noreferrer" className="font-medium text-orange-600 hover:text-orange-700 transition-colors">
              WatsonBuilds
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
