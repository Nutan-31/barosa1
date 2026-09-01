"use client";

import Link from "next/link";
import { useState } from "react";

interface Borrower {
  id: string;
  name: string;
  occupation: string;
  location: string;
  trustScore: number;
  amount: number;
  tenure: number;
  purpose: string;
  repaymentRate: number;
  loansSGiven: number;
}

export default function LenderPage() {
  const [filter, setFilter] = useState<string>("all");

  const borrowers: Borrower[] = [
    {
      id: "b1",
      name: "Priya Mehta",
      occupation: "Vegetable Vendor",
      location: "Nashik, Maharashtra",
      trustScore: 82,
      amount: 50000,
      tenure: 6,
      purpose: "Stock Expansion",
      repaymentRate: 98.2,
      loansSGiven: 1,
    },
    {
      id: "b2",
      name: "Raj Kumar",
      occupation: "Mobile Seller",
      location: "Pune, Maharashtra",
      trustScore: 78,
      amount: 75000,
      tenure: 9,
      purpose: "Inventory Purchase",
      repaymentRate: 96.5,
      loansSGiven: 3,
    },
    {
      id: "b3",
      name: "Sunita Devi",
      occupation: "Flower Vendor",
      location: "Mumbai, Maharashtra",
      trustScore: 85,
      amount: 40000,
      tenure: 6,
      purpose: "Business Expansion",
      repaymentRate: 99.1,
      loansSGiven: 2,
    },
    {
      id: "b4",
      name: "Karthik S.",
      occupation: "Fruit Seller",
      location: "Bangalore, Karnataka",
      trustScore: 81,
      amount: 60000,
      tenure: 12,
      purpose: "Equipment Purchase",
      repaymentRate: 97.8,
      loansSGiven: 4,
    },
    {
      id: "b5",
      name: "Meena Verma",
      occupation: "Dairy Farmer",
      location: "Delhi",
      trustScore: 88,
      amount: 100000,
      tenure: 9,
      purpose: "Farm Equipment",
      repaymentRate: 99.5,
      loansSGiven: 5,
    },
    {
      id: "b6",
      name: "Arjun Patel",
      occupation: "Tea Stall Owner",
      location: "Ahmedabad, Gujarat",
      trustScore: 76,
      amount: 30000,
      tenure: 3,
      purpose: "Store Renovation",
      repaymentRate: 95.2,
      loansSGiven: 1,
    },
  ];

  const filteredBorrowers =
    filter === "all"
      ? borrowers
      : filter === "high"
      ? borrowers.filter((b) => b.trustScore >= 85)
      : filter === "medium"
      ? borrowers.filter((b) => b.trustScore >= 75 && b.trustScore < 85)
      : borrowers.filter((b) => b.trustScore < 75);

  return (
    <main className="min-h-screen bg-[#0a0d12]">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-[#0a0d12]/95 backdrop-blur-sm">
        <Link href="/" className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </Link>
        <h1 className="text-xl font-bold text-white">Become a Lender</h1>
        <div className="w-8"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">

        {/* Hero */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Help your community grow</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Lend to trusted community members and earn competitive returns. All loans are backed by blockchain smart contracts.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#111620] border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">AVERAGE INTEREST RATE</p>
            <div className="text-4xl font-bold text-[#00e5a0]">8.5%</div>
            <p className="text-gray-500 text-xs mt-2">Competitive returns on your capital</p>
          </div>
          <div className="bg-[#111620] border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">REPAYMENT RATE</p>
            <div className="text-4xl font-bold text-[#3b7fff]">97.8%</div>
            <p className="text-gray-500 text-xs mt-2">Average across all loans</p>
          </div>
          <div className="bg-[#111620] border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">BORROWERS</p>
            <div className="text-4xl font-bold text-[#f5a623]">{borrowers.length}</div>
            <p className="text-gray-500 text-xs mt-2">Active borrowers seeking loans</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              filter === "all"
                ? "bg-[#00e5a0] text-black"
                : "bg-[#111620] border border-white/10 text-white hover:border-white/20"
            }`}
          >
            All Borrowers
          </button>
          <button
            onClick={() => setFilter("high")}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              filter === "high"
                ? "bg-[#00e5a0] text-black"
                : "bg-[#111620] border border-white/10 text-white hover:border-white/20"
            }`}
          >
            High Trust (85+)
          </button>
          <button
            onClick={() => setFilter("medium")}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              filter === "medium"
                ? "bg-[#00e5a0] text-black"
                : "bg-[#111620] border border-white/10 text-white hover:border-white/20"
            }`}
          >
            Medium Trust (75-84)
          </button>
          <button
            onClick={() => setFilter("low")}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${
              filter === "low"
                ? "bg-[#00e5a0] text-black"
                : "bg-[#111620] border border-white/10 text-white hover:border-white/20"
            }`}
          >
            Building Trust (&lt;75)
          </button>
        </div>

        {/* Borrowers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {filteredBorrowers.map((borrower) => (
            <div
              key={borrower.id}
              className="bg-gradient-to-br from-[#111620] to-[#0a0d12] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all group"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{borrower.name}</h3>
                  <p className="text-gray-400 text-sm">{borrower.occupation}</p>
                  <p className="text-gray-500 text-xs mt-1">📍 {borrower.location}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#00e5a0]">{borrower.trustScore}</div>
                  <p className="text-gray-400 text-xs">Trust Score</p>
                </div>
              </div>

              <div className="bg-[#0a0d12] rounded-xl p-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">LOAN AMOUNT</p>
                    <p className="text-white font-bold">₹{borrower.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">TENURE</p>
                    <p className="text-white font-bold">{borrower.tenure} months</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">PURPOSE</p>
                    <p className="text-white font-bold text-sm">{borrower.purpose}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-1">REPAY RATE</p>
                    <p className="text-[#00e5a0] font-bold">{borrower.repaymentRate}%</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="text-lg">👥</span>
                  <span className="text-gray-400 text-sm">{borrower.loansSGiven} previous loans</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-[#00e5a0]">8.5% p.a.</div>
                  <p className="text-gray-500 text-xs">Interest Rate</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="bg-[#00e5a0] text-black px-4 py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-all">
                  Lend Now
                </button>
                <button className="bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg font-bold text-sm hover:bg-white/10 transition-all">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredBorrowers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No borrowers found in this category.</p>
          </div>
        )}

        {/* How it Works */}
        <div className="bg-[#111620] border border-white/10 rounded-3xl p-12">
          <h3 className="text-2xl font-bold text-white mb-8">How Lending Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-[#00e5a0] mb-4">1</div>
              <h4 className="text-white font-bold mb-2">Browse Borrowers</h4>
              <p className="text-gray-400 text-sm">
                Review verified borrower profiles, trust scores, and loan requests from your community.
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#3b7fff] mb-4">2</div>
              <h4 className="text-white font-bold mb-2">Lend & Earn</h4>
              <p className="text-gray-400 text-sm">
                Lend any amount and earn 8.5% annual interest. Smart contracts ensure automatic repayment.
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#f5a623] mb-4">3</div>
              <h4 className="text-white font-bold mb-2">Get Paid</h4>
              <p className="text-gray-400 text-sm">
                Receive monthly payments directly to your wallet. All transactions are on blockchain.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
