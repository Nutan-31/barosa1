"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Dashboard() {
    // User data - replace with API call when backend is ready
    const currentUser = {
        name: "Priya Mehta",
        occupation: "Vegetable Vendor",
        location: "Nashik, Maharashtra",
        trustScore: 82,
        grade: "A",
        totalBorrowed: 47000,
        totalRepaid: 32000,
        vouchers: 5,
    };

    const trustFactors = [
        { label: "Utility Payments", score: 88, color: "#00e5a0", weight: "25%" },
        { label: "Community Trust", score: 79, color: "#3b7fff", weight: "30%" },
        { label: "Trade Network", score: 85, color: "#f5a623", weight: "20%" },
        { label: "Repay History", score: 92, color: "#00e5a0", weight: "15%" },
        { label: "Social Vouching", score: 70, color: "#c084fc", weight: "10%" },
    ];

    const activeLoans = [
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

    const loanHistory = [
        {
            id: "lh1",
            purpose: "Stock Expansion",
            lender: "Ravi Sharma",
            amount: 15000,
            date: "March 2025",
            status: "active",
        },
    ];

    const vouchers = [
        { id: "v1", name: "Rajan Kumar", occupation: "Grain Merchant", score: 88, relation: "Market neighbour, 3 years" },
        { id: "v2", name: "Sunita Devi", occupation: "Flower Vendor", score: 76, relation: "Same market, 2 years" },
        { id: "v3", name: "Karthik S.", occupation: "Fruit Seller", score: 81, relation: "Childhood friend" },
        { id: "v4", name: "Meena Verma", occupation: "Dairy Farmer", score: 74, relation: "Neighbour, 5 years" },
        { id: "v5", name: "Arjun Patel", occupation: "Tea Stall Owner", score: 79, relation: "Market neighbour, 1 year" },
    ];

    const repaidPercent = Math.round(
        (activeLoans[0].repaid / activeLoans[0].amount) * 100
    );

    return (
        <main className="min-h-screen bg-[#0a0d12]">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">

                {/* Welcome Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Welcome back, {currentUser.name.split(" ")[0]} 👋
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">
                            {currentUser.occupation} · {currentUser.location}
                        </p>
                    </div>
                    <Link
                        href="/apply"
                        className="bg-[#00e5a0] text-black px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all"
                    >
                        + Apply for Loan
                    </Link>
                </div>

                {/* Stats Row */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4,1fr)",
                        gap: "16px",
                    }}
                    className="mb-8"
                >
                    {[
                        {
                            label: "Trust Score",
                            value: currentUser.trustScore,
                            sub: `Grade ${currentUser.grade}`,
                            color: "#00e5a0",
                        },
                        {
                            label: "Total Borrowed",
                            value: `₹${(currentUser.totalBorrowed / 1000).toFixed(0)}K`,
                            sub: "Lifetime",
                            color: "#3b7fff",
                        },
                        {
                            label: "Total Repaid",
                            value: `₹${(currentUser.totalRepaid / 1000).toFixed(0)}K`,
                            sub: "On time",
                            color: "#f5a623",
                        },
                        {
                            label: "Vouchers",
                            value: currentUser.vouchers,
                            sub: "People trust you",
                            color: "#c084fc",
                        },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-[#111620] border border-white/10 rounded-xl p-5"
                            style={{ borderTop: `2px solid ${stat.color}` }}
                        >
                            <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">
                                {stat.label}
                            </div>
                            <div
                                className="text-3xl font-bold mb-1"
                                style={{ color: stat.color }}
                            >
                                {stat.value}
                            </div>
                            <div className="text-xs text-gray-500">{stat.sub}</div>
                        </div>
                    ))}
                </div>

                {/* Main Grid */}
                <div
                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
                    className="mb-6"
                >
                    {/* Active Loan */}
                    <div className="bg-[#111620] border border-white/10 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-bold text-white">Active Loan</h2>
                            <Link
                                href="/repay"
                                className="text-xs text-[#00e5a0] hover:underline"
                            >
                                View details →
                            </Link>
                        </div>

                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="text-3xl font-bold text-white">
                                    ₹{activeLoans[0].amount.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-400 mt-1">
                                    from {activeLoans[0].lender}
                                </div>
                            </div>
                            <span className="bg-[#00e5a0]/10 text-[#00e5a0] border border-[#00e5a0]/20 px-3 py-1 rounded-full text-xs font-medium">
                                Active
                            </span>
                        </div>

                        <div className="mb-3">
                            <div className="flex justify-between text-xs text-gray-400 mb-2">
                                <span>Repaid ₹{activeLoans[0].repaid.toLocaleString()}</span>
                                <span>{repaidPercent}%</span>
                            </div>
                            <div className="bg-white/10 rounded-full h-2">
                                <div
                                    className="bg-[#00e5a0] h-2 rounded-full transition-all"
                                    style={{ width: `${repaidPercent}%` }}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between text-xs text-gray-500 mt-4 pt-4 border-t border-white/5">
                            <span>Next due: {activeLoans[0].nextDue}</span>
                            <span className="text-[#00e5a0]">
                                ₹{activeLoans[0].nextAmount.toLocaleString()} due
                            </span>
                        </div>

                        {/* Milestones */}
                        <div className="mt-4 flex gap-2">
                            {activeLoans[0].milestones.map((m) => (
                                <div
                                    key={m.month}
                                    className={`flex-1 rounded-lg py-2 text-center text-xs font-medium ${m.paid
                                        ? "bg-[#00e5a0]/20 text-[#00e5a0]"
                                        : "bg-white/5 text-gray-600"
                                        }`}
                                >
                                    {m.paid ? "✓" : m.month.slice(0, 3)}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Trust Score */}
                    <div className="bg-[#111620] border border-white/10 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-bold text-white">Trust Score Breakdown</h2>
                            <Link
                                href="/score"
                                className="text-xs text-[#00e5a0] hover:underline"
                            >
                                Full details →
                            </Link>
                        </div>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="text-6xl font-bold text-[#00e5a0]">
                                {currentUser.trustScore}
                            </div>
                            <div>
                                <div className="text-white font-bold text-xl">
                                    Grade {currentUser.grade}
                                </div>
                                <div className="text-gray-400 text-sm">
                                    Top 15% in your area
                                </div>
                                <div className="text-[#00e5a0] text-xs mt-1">
                                    ↑ +4 pts this month
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            {trustFactors.map((f) => (
                                <div key={f.label} className="flex items-center gap-3">
                                    <div className="text-xs text-gray-400 w-32 flex-shrink-0">
                                        {f.label}
                                    </div>
                                    <div className="flex-1 bg-white/10 rounded-full h-1.5">
                                        <div
                                            className="h-1.5 rounded-full transition-all"
                                            style={{
                                                width: `${f.score}%`,
                                                background: f.color,
                                            }}
                                        />
                                    </div>
                                    <div
                                        className="text-xs font-medium w-6 text-right"
                                        style={{ color: f.color }}
                                    >
                                        {f.score}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Grid */}
                <div
                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
                >
                    {/* Vouchers */}
                    <div className="bg-[#111620] border border-white/10 rounded-xl p-6">
                        <h2 className="font-bold text-white mb-4">
                            Your Vouchers ({vouchers.length})
                        </h2>
                        <div className="flex flex-col gap-3">
                            {vouchers.map((v) => (
                                <div
                                    key={v.id}
                                    className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0"
                                >
                                    <div className="w-9 h-9 rounded-full bg-[#00e5a0]/10 border border-[#00e5a0]/20 flex items-center justify-center text-xs font-bold text-[#00e5a0]">
                                        {v.name.split(" ").map((n) => n[0]).join("")}
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium text-white">
                                            {v.name}
                                        </div>
                                        <div className="text-xs text-gray-500">{v.relation}</div>
                                    </div>
                                    <div className="text-sm font-bold text-[#00e5a0]">
                                        {v.score}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Loan History */}
                    <div className="bg-[#111620] border border-white/10 rounded-xl p-6">
                        <h2 className="font-bold text-white mb-4">Loan History</h2>
                        <div className="flex flex-col gap-3">
                            {loanHistory.map((l) => (
                                <div
                                    key={l.id}
                                    className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                                >
                                    <div>
                                        <div className="text-sm font-medium text-white">
                                            {l.purpose}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {l.lender} · {l.date}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-white">
                                            ₹{l.amount.toLocaleString()}
                                        </div>
                                        <span className="text-xs bg-[#00e5a0]/10 text-[#00e5a0] px-2 py-0.5 rounded-full">
                                            {l.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-sm">
                            <span className="text-gray-400">Total repaid on time</span>
                            <span className="text-[#00e5a0] font-bold">100%</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}