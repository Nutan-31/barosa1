"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Onboarding() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        occupation: "",
        location: "",
        aadhaar: "",
        utilityMonths: 9,
        vouchers: 3,
    });

    const update = (field: string, value: string | number) =>
        setForm((prev) => ({ ...prev, [field]: value }));

    const liveScore = Math.min(
        98,
        Math.round(40 + form.utilityMonths * 3.2 + form.vouchers * 3.8)
    );

    return (
        <main className="min-h-screen bg-[#0a0d12] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-xl">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-[#00e5a0] rounded-lg flex items-center justify-center">
                            <span className="text-black font-bold text-sm">B</span>
                        </div>
                        <span className="font-bold text-xl text-white">
                            Bha<span className="text-[#00e5a0]">rosa</span>
                        </span>
                    </div>
                    <p className="text-gray-400 text-sm">Create your trust profile</p>
                </div>

                {/* Step Indicator */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${s === step
                                        ? "bg-[#00e5a0] text-black"
                                        : s < step
                                            ? "bg-[#00e5a0]/30 text-[#00e5a0]"
                                            : "bg-white/10 text-gray-500"
                                    }`}
                            >
                                {s < step ? "✓" : s}
                            </div>
                            {s < 3 && (
                                <div
                                    className={`w-12 h-0.5 ${s < step ? "bg-[#00e5a0]" : "bg-white/10"
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Card */}
                <div className="bg-[#111620] border border-white/10 rounded-2xl p-8">

                    {/* STEP 1 */}
                    {step === 1 && (
                        <div className="flex flex-col gap-5">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-1">
                                    Personal Details
                                </h2>
                                <p className="text-gray-400 text-sm">
                                    Tell us who you are. No bank account needed.
                                </p>
                            </div>
                            {[
                                { label: "Full Name", field: "name", placeholder: "Priya Mehta", type: "text" },
                                { label: "Phone Number", field: "phone", placeholder: "+91 98765 43210", type: "tel" },
                                { label: "Aadhaar (last 4 digits)", field: "aadhaar", placeholder: "XXXX", type: "text" },
                            ].map((f) => (
                                <div key={f.field} className="flex flex-col gap-2">
                                    <label className="text-xs text-gray-400 uppercase tracking-wider">
                                        {f.label}
                                    </label>
                                    <input
                                        type={f.type}
                                        placeholder={f.placeholder}
                                        value={form[f.field as keyof typeof form] as string}
                                        onChange={(e) => update(f.field, e.target.value)}
                                        className="bg-[#0a0d12] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00e5a0] transition-colors"
                                    />
                                </div>
                            ))}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-gray-400 uppercase tracking-wider">
                                    Occupation
                                </label>
                                <select
                                    value={form.occupation}
                                    onChange={(e) => update("occupation", e.target.value)}
                                    className="bg-[#0a0d12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00e5a0] transition-colors"
                                >
                                    <option value="">Select your occupation</option>
                                    <option>Vegetable / Fruit Vendor</option>
                                    <option>Small Farmer</option>
                                    <option>Street Food Vendor</option>
                                    <option>Daily Wage Worker</option>
                                    <option>Artisan / Craftsperson</option>
                                    <option>Gig Worker</option>
                                    <option>Domestic Worker</option>
                                    <option>Small Shop Owner</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs text-gray-400 uppercase tracking-wider">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    placeholder="Nashik, Maharashtra"
                                    value={form.location}
                                    onChange={(e) => update("location", e.target.value)}
                                    className="bg-[#0a0d12] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#00e5a0] transition-colors"
                                />
                            </div>
                        </div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <div className="flex flex-col gap-6">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-1">
                                    Trust Signals
                                </h2>
                                <p className="text-gray-400 text-sm">
                                    This is how we build your score — no bank history needed.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3">
                                <label className="text-xs text-gray-400 uppercase tracking-wider">
                                    Utility bills paid on time (last 12 months)
                                </label>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-gray-400">0 months</span>
                                    <span className="text-[#00e5a0] font-bold">
                                        {form.utilityMonths} / 12 months
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={12}
                                    value={form.utilityMonths}
                                    onChange={(e) => update("utilityMonths", Number(e.target.value))}
                                    className="w-full accent-[#00e5a0]"
                                />
                                <p className="text-xs text-gray-500">
                                    Electricity, water, gas — any utility bill counts
                                </p>
                            </div>

                            <div className="flex flex-col gap-3">
                                <label className="text-xs text-gray-400 uppercase tracking-wider">
                                    Community members who will vouch for you
                                </label>
                                <div className="flex items-center justify-between text-sm mb-1">
                                    <span className="text-gray-400">0 people</span>
                                    <span className="text-[#00e5a0] font-bold">
                                        {form.vouchers} people
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={10}
                                    value={form.vouchers}
                                    onChange={(e) => update("vouchers", Number(e.target.value))}
                                    className="w-full accent-[#00e5a0]"
                                />
                                <p className="text-xs text-gray-500">
                                    Neighbours, market vendors, employers — anyone who trusts you
                                </p>
                            </div>

                            {/* Live Score Preview */}
                            <div className="bg-[#0a0d12] border border-[#00e5a0]/20 rounded-xl p-5">
                                <div className="text-xs text-gray-400 uppercase tracking-wider mb-3">
                                    Live Trust Score Preview
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-5xl font-bold text-[#00e5a0]">
                                        {liveScore}
                                    </div>
                                    <div>
                                        <div className="text-white font-bold text-lg">
                                            {liveScore >= 80 ? "Grade A" : liveScore >= 70 ? "Grade B+" : liveScore >= 60 ? "Grade B" : "Grade C"}
                                        </div>
                                        <div className="text-gray-400 text-sm">
                                            {liveScore >= 80
                                                ? "Eligible for up to ₹1,00,000"
                                                : liveScore >= 70
                                                    ? "Eligible for up to ₹60,000"
                                                    : liveScore >= 60
                                                        ? "Eligible for up to ₹40,000"
                                                        : "Eligible for up to ₹20,000"}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-3 bg-white/10 rounded-full h-2">
                                    <div
                                        className="bg-[#00e5a0] h-2 rounded-full transition-all duration-500"
                                        style={{ width: `${liveScore}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <div className="flex flex-col gap-6">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-1">
                                    You are ready 🎉
                                </h2>
                                <p className="text-gray-400 text-sm">
                                    Your trust profile has been created on-chain.
                                </p>
                            </div>

                            <div className="bg-[#0a0d12] rounded-xl p-5 flex flex-col gap-3">
                                {[
                                    { label: "Name", value: form.name || "Priya Mehta" },
                                    { label: "Occupation", value: form.occupation || "Vegetable Vendor" },
                                    { label: "Location", value: form.location || "Nashik, Maharashtra" },
                                    { label: "Trust Score", value: `${liveScore} / 100` },
                                    { label: "Wallet", value: "0x7f3a...c4e9 (created)" },
                                ].map((item) => (
                                    <div key={item.label} className="flex justify-between items-center text-sm border-b border-white/5 pb-2 last:border-0 last:pb-0">
                                        <span className="text-gray-400">{item.label}</span>
                                        <span className="text-white font-medium">{item.value}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-[#00e5a0]/10 border border-[#00e5a0]/20 rounded-xl p-4 text-sm text-[#00e5a0]">
                                ✓ Profile recorded on Polygon zkEVM · Contract: 0x9f2c...a841
                            </div>
                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex gap-3 mt-8">
                        {step > 1 && (
                            <button
                                onClick={() => setStep((s) => s - 1)}
                                className="flex-1 bg-white/5 border border-white/10 text-white py-3 rounded-xl font-bold hover:bg-white/10 transition-all"
                            >
                                ← Back
                            </button>
                        )}
                        <button
                            onClick={() => {
                                if (step < 3) setStep((s) => s + 1);
                                else router.push("/dashboard");
                            }}
                            className="flex-1 bg-[#00e5a0] text-black py-3 rounded-xl font-bold hover:opacity-90 transition-all"
                        >
                            {step === 3 ? "Go to Dashboard →" : "Continue →"}
                        </button>
                    </div>

                </div>
            </div>
        </main>
    );
}