"use client";

import Link from "next/link";
import { useState } from "react";

export default function ApplyPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    loanAmount: 50000,
    purpose: "inventory",
    tenure: 6,
    startDate: "",
  });

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const loanPurposes = [
    { id: "inventory", label: "Stock/Inventory", icon: "📦" },
    { id: "equipment", label: "Equipment Purchase", icon: "🔧" },
    { id: "repair", label: "Business Repair", icon: "🏗️" },
    { id: "expansion", label: "Business Expansion", icon: "📈" },
    { id: "emergency", label: "Emergency Fund", icon: "⚠️" },
    { id: "other", label: "Other", icon: "💼" },
  ];

  const monthlyPayment = Math.round((formData.loanAmount / formData.tenure) * 1.0085);
  const totalInterest = monthlyPayment * formData.tenure - formData.loanAmount;

  return (
    <main className="min-h-screen bg-[#0a0d12]">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-[#0a0d12]/95 backdrop-blur-sm">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </Link>
        <h1 className="text-xl font-bold text-white">Apply for Loan</h1>
        <div className="w-8"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-8 py-12">

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  s === step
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
                  className={`w-16 h-0.5 ${s < step ? "bg-[#00e5a0]" : "bg-white/10"}`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="bg-[#111620] border border-white/10 rounded-3xl p-8 md:p-12">

          {/* STEP 1: Loan Amount */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">How much do you need?</h2>
                <p className="text-gray-400">Based on your score, you can borrow up to ₹2.5L</p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="text-white font-bold">Loan Amount</label>
                    <div className="text-3xl font-bold text-[#00e5a0]">₹{formData.loanAmount.toLocaleString()}</div>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="250000"
                    step="5000"
                    value={formData.loanAmount}
                    onChange={(e) => handleChange("loanAmount", parseInt(e.target.value))}
                    className="w-full h-2 bg-[#0a0d12] rounded-lg appearance-none cursor-pointer accent-[#00e5a0]"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>₹10K</span>
                    <span>₹2.5L</span>
                  </div>
                </div>

                <div className="mt-8">
                  <label className="text-white font-bold block mb-4">Repayment Tenure</label>
                  <div className="grid grid-cols-3 gap-4">
                    {[3, 6, 9, 12].map((months) => (
                      <button
                        key={months}
                        onClick={() => handleChange("tenure", months)}
                        className={`p-4 rounded-xl font-bold transition-all ${
                          formData.tenure === months
                            ? "bg-[#00e5a0] text-black"
                            : "bg-[#0a0d12] border border-white/10 text-white hover:border-white/20"
                        }`}
                      >
                        {months} mo
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#0a0d12] rounded-2xl p-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Monthly Payment</span>
                  <span className="text-white font-bold">₹{monthlyPayment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Interest</span>
                  <span className="text-white font-bold">₹{totalInterest.toLocaleString()}</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="text-gray-300 font-bold">Total Amount</span>
                  <span className="text-[#00e5a0] font-bold text-lg">₹{(formData.loanAmount + totalInterest).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-[#00e5a0] text-black px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all"
              >
                Continue
              </button>
            </div>
          )}

          {/* STEP 2: Purpose & Timeline */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">What&apos;s the loan for?</h2>
                <p className="text-gray-400">Tell us how you plan to use the loan</p>
              </div>

              <div>
                <label className="text-white font-bold block mb-4">Loan Purpose</label>
                <div className="grid grid-cols-2 gap-4">
                  {loanPurposes.map((purpose) => (
                    <button
                      key={purpose.id}
                      onClick={() => handleChange("purpose", purpose.id)}
                      className={`p-6 rounded-xl transition-all text-center ${
                        formData.purpose === purpose.id
                          ? "bg-[#00e5a0]/20 border border-[#00e5a0]"
                          : "bg-[#0a0d12] border border-white/10 hover:border-white/20"
                      }`}
                    >
                      <div className="text-3xl mb-2">{purpose.icon}</div>
                      <div className="text-white font-bold text-sm">{purpose.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-white font-bold block mb-2">When do you want to start?</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                  className="w-full bg-[#0a0d12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00e5a0] transition-colors"
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-white/5 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all border border-white/10"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-[#00e5a0] text-black px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Review & Confirm */}
          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Review Your Application</h2>
                <p className="text-gray-400">Make sure everything looks good</p>
              </div>

              <div className="space-y-4 bg-[#0a0d12] rounded-2xl p-6">
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-400">Loan Amount</span>
                  <span className="text-white font-bold text-lg">₹{formData.loanAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-400">Tenure</span>
                  <span className="text-white font-bold">{formData.tenure} months</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-400">Purpose</span>
                  <span className="text-white font-bold capitalize">{formData.purpose.replace("-", " ")}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-400">Monthly Payment</span>
                  <span className="text-white font-bold">₹{monthlyPayment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Interest Rate</span>
                  <span className="text-white font-bold">8.5% p.a.</span>
                </div>
              </div>

              <div className="bg-[#00e5a0]/10 border border-[#00e5a0]/20 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <p className="text-white font-bold">Ready to apply!</p>
                    <p className="text-gray-400 text-sm mt-1">
                      Your application will be reviewed by community lenders. You&apos;ll be matched based on your trust score and loan requirements.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-white/5 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all border border-white/10"
                >
                  Back
                </button>
                <button
                  onClick={() => alert("Application submitted! You'll be notified when lenders respond.")}
                  className="flex-1 bg-[#00e5a0] text-black px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all"
                >
                  Submit Application
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </main>
  );
}
