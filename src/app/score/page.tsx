"use client";

import Link from "next/link";
import { useState } from "react";

export default function ScorePage() {
  const [trustScore] = useState(82);
  const [grade] = useState("A");
  const [memberSince] = useState("January 2024");

  const trustFactors = [
    { label: "Utility Payments", score: 88, color: "#00e5a0", weight: "25%", description: "Bills paid on time" },
    { label: "Community Trust", score: 79, color: "#3b7fff", weight: "30%", description: "Vouched by community" },
    { label: "Trade Network", score: 85, color: "#f5a623", weight: "20%", description: "Trade history & reliability" },
    { label: "Repay History", score: 92, color: "#00e5a0", weight: "15%", description: "Loan repayment record" },
    { label: "Social Vouching", score: 70, color: "#c084fc", weight: "10%", description: "Community vouches" },
  ];

  const overallScore = Math.round(
    (88 * 0.25 + 79 * 0.3 + 85 * 0.2 + 92 * 0.15 + 70 * 0.1)
  );

  return (
    <main className="min-h-screen bg-[#0a0d12]">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-[#0a0d12]/95 backdrop-blur-sm">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </Link>
        <h1 className="text-xl font-bold text-white">Trust Score</h1>
        <div className="w-8"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-8 py-12">

        {/* Main Score Card */}
        <div className="bg-gradient-to-br from-[#111620] to-[#0a0d12] border border-white/10 rounded-3xl p-12 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <p className="text-gray-400 text-sm mb-4">YOUR TRUST SCORE</p>
              <div className="flex items-start gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-8xl font-bold text-[#00e5a0]">{trustScore}</span>
                    <span className="text-4xl font-bold text-gray-400">/100</span>
                  </div>
                  <p className="text-gray-400 text-lg mt-2">Grade: <span className="text-[#00e5a0] font-bold">{grade}</span></p>
                  <p className="text-gray-500 text-sm mt-3">Member since {memberSince}</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative w-48 h-48 mx-auto">
                <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                  <circle cx="100" cy="100" r="90" fill="none" stroke="#1a1f2e" strokeWidth="20" />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#00e5a0"
                    strokeWidth="20"
                    strokeDasharray={`${(trustScore / 100) * 565.48} 565.48`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-3xl font-bold text-white">{trustScore}%</div>
                  <div className="text-xs text-gray-400 mt-1">Excellent</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Factors */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-8">Trust Factors Breakdown</h2>
          <div className="space-y-4">
            {trustFactors.map((factor) => (
              <div key={factor.label} className="bg-[#111620]/60 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">{factor.label}</h3>
                    <p className="text-gray-400 text-sm">{factor.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold" style={{ color: factor.color }}>
                      {factor.score}
                    </div>
                    <div className="text-gray-400 text-sm">Weight: {factor.weight}</div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-[#0a0d12] rounded-full h-2">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${factor.score}%`,
                      backgroundColor: factor.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Score Impact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#111620]/60 border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">MAX LOAN AMOUNT</p>
            <div className="text-3xl font-bold text-[#00e5a0]">₹2.5L</div>
            <p className="text-gray-500 text-xs mt-2">Based on your score & history</p>
          </div>
          <div className="bg-[#111620]/60 border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">INTEREST RATE</p>
            <div className="text-3xl font-bold text-[#3b7fff]">8.5%</div>
            <p className="text-gray-500 text-xs mt-2">Annual rate (competitive)</p>
          </div>
          <div className="bg-[#111620]/60 border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">APPROVAL CHANCE</p>
            <div className="text-3xl font-bold text-[#f5a623]">94%</div>
            <p className="text-gray-500 text-xs mt-2">Based on your profile</p>
          </div>
        </div>

        {/* Tips */}
        <div className="bg-[#00e5a0]/10 border border-[#00e5a0]/20 rounded-2xl p-8">
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <span className="text-2xl">💡</span> How to improve your score
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-[#00e5a0] font-bold mt-1">•</span>
              <span>Pay your utility bills on time every month</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#00e5a0] font-bold mt-1">•</span>
              <span>Repay your loans consistently to build trust</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#00e5a0] font-bold mt-1">•</span>
              <span>Get more community members to vouch for you</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#00e5a0] font-bold mt-1">•</span>
              <span>Maintain a strong network in your market/community</span>
            </li>
          </ul>
        </div>

      </div>
    </main>
  );
}
