"use client";

import Link from "next/link";
import { useState } from "react";

export default function RepayPage() {
  const [selectedLoan, setSelectedLoan] = useState(0);

  const loans = [
    {
      id: "l1",
      lender: "Ravi Sharma",
      amount: 15000,
      disbursed: "March 1, 2025",
      term: "6 months",
      interestRate: 8.5,
      repaid: 7500,
      nextDue: "June 1, 2025",
      nextAmount: 2500,
      status: "active",
      contractHash: "0x4a2f...e391",
      milestones: [
        { month: "March", amount: 2500, paid: true, date: "Mar 1" },
        { month: "April", amount: 2500, paid: true, date: "Apr 1" },
        { month: "May", amount: 2500, paid: true, date: "May 1" },
        { month: "June", amount: 2500, paid: false, date: "Jun 1" },
        { month: "July", amount: 2500, paid: false, date: "Jul 1" },
        { month: "August", amount: 2500, paid: false, date: "Aug 1" },
      ],
    },
  ];

  const loan = loans[selectedLoan];
  const progressPercent = (loan.repaid / loan.amount) * 100;
  const daysUntilDue = 15;

  return (
    <main className="min-h-screen bg-[#0a0d12]">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-[#0a0d12]/95 backdrop-blur-sm">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </Link>
        <h1 className="text-xl font-bold text-white">Loan Repayment</h1>
        <div className="w-8"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-8 py-12">

        {/* Tabs for multiple loans */}
        {loans.length > 1 && (
          <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
            {loans.map((l, idx) => (
              <button
                key={l.id}
                onClick={() => setSelectedLoan(idx)}
                className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedLoan === idx
                    ? "bg-[#00e5a0] text-black"
                    : "bg-[#111620] border border-white/10 text-white hover:border-white/20"
                }`}
              >
                Loan from {l.lender}
              </button>
            ))}
          </div>
        )}

        {/* Main Card */}
        <div className="bg-gradient-to-br from-[#111620] to-[#0a0d12] border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            
            {/* Left: Progress */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Loan from {loan.lender}</h2>
                <p className="text-gray-400">Borrowed on {loan.disbursed}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400 text-sm">Repayment Progress</span>
                    <span className="text-[#00e5a0] font-bold">{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="w-full bg-[#0a0d12] rounded-full h-3">
                    <div
                      className="h-full rounded-full bg-[#00e5a0] transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#0a0d12] rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Borrowed</span>
                    <span className="text-white font-bold">₹{loan.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Already Repaid</span>
                    <span className="text-[#00e5a0] font-bold">₹{loan.repaid.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between">
                    <span className="text-gray-400">Remaining</span>
                    <span className="text-white font-bold">₹{(loan.amount - loan.repaid).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Next Payment */}
            <div className="bg-[#00e5a0]/10 border border-[#00e5a0]/30 rounded-2xl p-8">
              <p className="text-[#00e5a0] font-bold text-sm mb-2">NEXT PAYMENT DUE</p>
              <div className="text-5xl font-bold text-white mb-1">₹{loan.nextAmount.toLocaleString()}</div>
              <p className="text-gray-400 mb-6">Due on {loan.nextDue}</p>
              
              <div className="flex items-center gap-2 mb-8 text-sm">
                <span className="text-[#00e5a0] font-bold">{daysUntilDue} days</span>
                <span className="text-gray-400">remaining</span>
              </div>

              <button className="w-full bg-[#00e5a0] text-black px-6 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all mb-3">
                Pay Now
              </button>
              <button className="w-full bg-[#0a0d12] border border-white/10 text-white px-6 py-4 rounded-xl font-bold text-lg hover:border-white/20 transition-all">
                View Payment Options
              </button>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs text-gray-500 mb-2">Contract on Blockchain</p>
                <p className="text-gray-400 font-mono text-xs break-all">{loan.contractHash}</p>
              </div>
            </div>
          </div>

          {/* Loan Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 pb-12 border-b border-white/10">
            <div className="bg-[#0a0d12] rounded-2xl p-4">
              <p className="text-gray-400 text-xs mb-1">LOAN TERM</p>
              <p className="text-white font-bold">{loan.term}</p>
            </div>
            <div className="bg-[#0a0d12] rounded-2xl p-4">
              <p className="text-gray-400 text-xs mb-1">INTEREST RATE</p>
              <p className="text-white font-bold">{loan.interestRate}%</p>
            </div>
            <div className="bg-[#0a0d12] rounded-2xl p-4">
              <p className="text-gray-400 text-xs mb-1">STATUS</p>
              <p className="text-[#00e5a0] font-bold capitalize">{loan.status}</p>
            </div>
            <div className="bg-[#0a0d12] rounded-2xl p-4">
              <p className="text-gray-400 text-xs mb-1">MILESTONES</p>
              <p className="text-white font-bold">{loan.milestones.filter(m => m.paid).length}/{loan.milestones.length}</p>
            </div>
          </div>

          {/* Payment Milestones */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">Payment Schedule</h3>
            <div className="space-y-3">
              {loan.milestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    milestone.paid
                      ? "bg-[#00e5a0]/10 border-[#00e5a0]/20"
                      : "bg-[#0a0d12] border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                        milestone.paid
                          ? "bg-[#00e5a0] text-black"
                          : "bg-white/10 text-gray-400"
                      }`}
                    >
                      {milestone.paid ? "✓" : ""}
                    </div>
                    <div>
                      <p className="text-white font-bold">{milestone.month}</p>
                      <p className="text-gray-400 text-sm">{milestone.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${milestone.paid ? "text-[#00e5a0]" : "text-white"}`}>
                      ₹{milestone.amount.toLocaleString()}
                    </p>
                    {milestone.paid && <p className="text-[#00e5a0] text-xs">Paid</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-[#111620] border border-white/10 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-white mb-4">Need Help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="text-left p-4 rounded-xl bg-[#0a0d12] hover:border-[#00e5a0] border border-white/10 transition-all">
              <p className="text-[#00e5a0] font-bold mb-1">📞 Contact Lender</p>
              <p className="text-gray-400 text-sm">Message your lender directly</p>
            </button>
            <button className="text-left p-4 rounded-xl bg-[#0a0d12] hover:border-[#00e5a0] border border-white/10 transition-all">
              <p className="text-[#00e5a0] font-bold mb-1">📄 View Contract</p>
              <p className="text-gray-400 text-sm">View smart contract details</p>
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
