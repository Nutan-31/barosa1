"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0d12] flex flex-col">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-[#0a0d12]/95 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00e5a0] rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-sm">B</span>
          </div>
          <span className="font-bold text-lg text-white">
            Bha<span className="text-[#00e5a0]">rosa</span>
          </span>
        </div>
        <Link
          href="/onboarding"
          className="bg-[#00e5a0] text-black px-5 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-all hover:scale-105"
        >
          Get Started
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 md:px-8 py-24 md:py-32">

        <div className="inline-flex items-center gap-2 bg-[#00e5a0]/10 border border-[#00e5a0]/20 rounded-full px-4 py-2 mb-10">
          <div className="w-2 h-2 bg-[#00e5a0] rounded-full animate-pulse"></div>
          <span className="text-[#00e5a0] text-sm font-medium">Live on Polygon zkEVM</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight max-w-4xl">
          Credit for those
          <br />
          <span className="text-[#00e5a0]">banks ignore</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
          Bharosa replaces your CIBIL score with something more powerful —
          your community&apos;s trust. If your neighbours vouch for you,
          you deserve a loan.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Link
            href="/onboarding"
            className="bg-[#00e5a0] text-black px-8 py-3.5 rounded-xl font-bold text-lg hover:opacity-90 transition-all hover:scale-105 w-full sm:w-auto"
          >
            I want to borrow →
          </Link>
          <Link
            href="/lender"
            className="bg-white/5 border border-white/10 text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all w-full sm:w-auto"
          >
            I want to lend ₹
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl w-full">
          {[
            { value: "₹2.4 Cr", label: "Loans Disbursed" },
            { value: "843", label: "Active Borrowers" },
            { value: "98.2%", label: "Repayment Rate" },
            { value: "451M", label: "Indians Underserved" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#111620]/80 border border-white/10 rounded-xl p-6 text-center hover:border-white/20 hover:bg-[#111620] transition-all"
            >
              <div className="text-3xl md:text-4xl font-bold text-[#00e5a0] mb-2">{stat.value}</div>
              <div className="text-gray-400 text-xs md:text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 md:px-8 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-20">
            How Bharosa works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                step: "01",
                title: "Build your Trust Score",
                desc: "We look at your utility bills, who vouches for you in the community, and your trade history — not your bank statement.",
                color: "#00e5a0",
              },
              {
                step: "02",
                title: "Get matched with a Lender",
                desc: "Real people in your city see your Trust Score and decide to lend. No bank, no middleman, no hidden fees.",
                color: "#3b7fff",
              },
              {
                step: "03",
                title: "Loan locked on blockchain",
                desc: "The agreement is written into a smart contract. Nobody can alter it. When you repay, your score grows automatically.",
                color: "#f5a623",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col bg-[#111620]/60 border border-white/10 rounded-2xl p-8 hover:border-white/20 hover:bg-[#111620] transition-all group"
              >
                <div
                  className="text-5xl font-bold mb-6 opacity-20 group-hover:opacity-30 transition-opacity"
                  style={{ color: item.color }}
                >
                  {item.step}
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-gray-400 text-base leading-relaxed flex-grow">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Priya's Story */}
      <section className="px-6 md:px-8 py-24 bg-[#111620]/50 border-t border-white/10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 bg-[#00e5a0]/10 border border-[#00e5a0]/30 rounded-full flex items-center justify-center mx-auto mb-12 text-5xl hover:bg-[#00e5a0]/20 transition-all">
            🥬
          </div>
          <blockquote className="text-2xl md:text-3xl text-white font-medium leading-relaxed mb-12">
            &quot;I sell vegetables every day, always pay my debts, and everyone
            in my market knows me. The bank said no because I had no credit
            history. Bharosa said yes because my community vouched for me.&quot;
          </blockquote>
          <div>
            <div className="text-[#00e5a0] font-bold text-lg">Priya Mehta</div>
            <div className="text-gray-500 text-sm mt-1">Vegetable Vendor, Nashik · Trust Score: 82</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-8 py-12 border-t border-white/10 text-center text-gray-500 text-sm">
        © 2025 Bharosa · Built for India&apos;s informal economy · Powered by Polygon zkEVM
      </footer>

    </main>
  );
}