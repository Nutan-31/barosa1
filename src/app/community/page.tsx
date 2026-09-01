"use client";

import Link from "next/link";
import { useState } from "react";

interface CommunityMember {
  id: string;
  name: string;
  occupation: string;
  trustScore: number;
  x: number;
  y: number;
  isYou?: boolean;
}

interface Connection {
  from: string;
  to: string;
  weight: number;
  trustLevel: string;
}

export default function CommunityPage() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const members: CommunityMember[] = [
    { id: "you", name: "You", occupation: "Vegetable Vendor", trustScore: 82, x: 50, y: 50, isYou: true },
    { id: "rajan", name: "Rajan Kumar", occupation: "Grain Merchant", trustScore: 88, x: 20, y: 30 },
    { id: "sunita", name: "Sunita Devi", occupation: "Flower Vendor", trustScore: 76, x: 80, y: 25 },
    { id: "karthik", name: "Karthik S.", occupation: "Fruit Seller", trustScore: 81, x: 30, y: 70 },
    { id: "meena", name: "Meena Verma", occupation: "Dairy Farmer", trustScore: 74, x: 70, y: 75 },
    { id: "arjun", name: "Arjun Patel", occupation: "Tea Stall Owner", trustScore: 79, x: 50, y: 80 },
    { id: "priya", name: "Priya Gupta", occupation: "Textile Vendor", trustScore: 85, x: 25, y: 50 },
    { id: "amit", name: "Amit Singh", occupation: "Mobile Seller", trustScore: 77, x: 75, y: 50 },
    { id: "leela", name: "Leela Desai", occupation: "Spice Dealer", trustScore: 83, x: 50, y: 20 },
  ];

  const connections: Connection[] = [
    { from: "you", to: "rajan", weight: 0.95, trustLevel: "Very High" },
    { from: "you", to: "sunita", weight: 0.76, trustLevel: "High" },
    { from: "you", to: "karthik", weight: 0.81, trustLevel: "High" },
    { from: "rajan", to: "priya", weight: 0.88, trustLevel: "Very High" },
    { from: "sunita", to: "meena", weight: 0.70, trustLevel: "Medium" },
    { from: "karthik", to: "arjun", weight: 0.79, trustLevel: "High" },
    { from: "you", to: "leela", weight: 0.73, trustLevel: "Medium" },
    { from: "rajan", to: "amit", weight: 0.82, trustLevel: "High" },
  ];

  const selectedMemberData = members.find(m => m.id === selectedMember) || members[0];
  const memberConnections = connections.filter(c => c.from === selectedMember || c.to === selectedMember);

  return (
    <main className="min-h-screen bg-[#0a0d12]">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 border-b border-white/10 bg-[#0a0d12]/95 backdrop-blur-sm">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">
          ← Back
        </Link>
        <h1 className="text-xl font-bold text-white">Community Trust Network</h1>
        <div className="w-8"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">

        {/* Info */}
        <div className="mb-8">
          <p className="text-gray-400 text-lg">
            Your trust network is built on real relationships with people in your community. The stronger your connections, the higher your trust score.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Graph Visualization */}
          <div className="lg:col-span-2">
            <div className="bg-[#111620] border border-white/10 rounded-3xl p-8 aspect-square relative overflow-hidden">
              
              {/* SVG Graph */}
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100">
                {/* Connections */}
                {connections.map((conn, idx) => {
                  const fromNode = members.find(m => m.id === conn.from);
                  const toNode = members.find(m => m.id === conn.to);
                  if (!fromNode || !toNode) return null;
                  
                  return (
                    <line
                      key={idx}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke="#ffffff"
                      strokeWidth={conn.weight * 1.5}
                      opacity={conn.weight * 0.5}
                      strokeLinecap="round"
                    />
                  );
                })}

                {/* Nodes */}
                {members.map((member) => (
                  <g key={member.id}>
                    <circle
                      cx={member.x}
                      cy={member.y}
                      r={member.isYou ? 4 : 3}
                      fill={member.isYou ? "#00e5a0" : "#3b7fff"}
                      opacity={selectedMember === null || selectedMember === member.id || 
                              connections.some(c => (c.from === selectedMember && c.to === member.id) || 
                                                   (c.to === selectedMember && c.from === member.id)) ? 1 : 0.3}
                      onClick={() => setSelectedMember(member.id)}
                      className="cursor-pointer transition-opacity"
                    />
                  </g>
                ))}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#00e5a0]"></div>
                  <span className="text-gray-400">You</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#3b7fff]"></div>
                  <span className="text-gray-400">Community</span>
                </div>
              </div>

              {/* Info Label */}
              <div className="absolute top-4 right-4 bg-[#0a0d12]/80 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-400">
                {selectedMember ? "Click a node to see details" : "Click a node to explore"}
              </div>
            </div>
          </div>

          {/* Member Details */}
          <div>
            <div className="bg-gradient-to-br from-[#111620] to-[#0a0d12] border border-white/10 rounded-3xl p-8 sticky top-24">
              
              {/* Member Card */}
              <div className="mb-8 pb-8 border-b border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                    selectedMemberData.isYou 
                      ? "bg-[#00e5a0]/20 text-[#00e5a0]" 
                      : "bg-[#3b7fff]/20 text-[#3b7fff]"
                  }`}>
                    {selectedMemberData.isYou ? "👤" : "👥"}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedMemberData.name}</h3>
                    <p className="text-gray-400 text-sm">{selectedMemberData.occupation}</p>
                  </div>
                </div>

                <div className="bg-[#0a0d12] rounded-2xl p-4">
                  <p className="text-gray-400 text-xs mb-1">TRUST SCORE</p>
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-bold text-[#00e5a0]">{selectedMemberData.trustScore}</span>
                    <div className="flex-1">
                      <div className="w-full bg-[#111620] rounded-full h-2">
                        <div
                          className="h-full rounded-full bg-[#00e5a0]"
                          style={{ width: `${selectedMemberData.trustScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connections */}
              <div>
                <h4 className="text-white font-bold mb-4">Connections ({memberConnections.length})</h4>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {memberConnections.length > 0 ? (
                    memberConnections.map((conn, idx) => {
                      const otherMemberId = conn.from === selectedMember ? conn.to : conn.from;
                      const otherMember = members.find(m => m.id === otherMemberId);
                      if (!otherMember) return null;

                      return (
                        <div key={idx} className="bg-[#0a0d12] rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-white text-sm font-bold">{otherMember.name}</p>
                            <span className={`text-xs font-bold px-2 py-1 rounded ${
                              conn.weight > 0.8 ? "bg-[#00e5a0]/20 text-[#00e5a0]" :
                              conn.weight > 0.6 ? "bg-[#3b7fff]/20 text-[#3b7fff]" :
                              "bg-white/10 text-gray-400"
                            }`}>
                              {conn.trustLevel}
                            </span>
                          </div>
                          <p className="text-gray-400 text-xs">{otherMember.occupation}</p>
                          <div className="mt-2 h-1 bg-[#111620] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#00e5a0]"
                              style={{ width: `${conn.weight * 100}%` }}
                            />
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-gray-500 text-sm">No connections yet</p>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="mt-8 pt-8 border-t border-white/10 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Direct connections</span>
                  <span className="text-white font-bold">{memberConnections.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Network size</span>
                  <span className="text-white font-bold">{members.length} people</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* All Members List */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">All Community Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {members.map((member) => (
              <button
                key={member.id}
                onClick={() => setSelectedMember(member.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selectedMember === member.id
                    ? "bg-[#00e5a0]/20 border-[#00e5a0]"
                    : "bg-[#111620] border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-white">{member.name}</h4>
                  <span className={`text-sm font-bold ${member.isYou ? "text-[#00e5a0]" : "text-[#3b7fff]"}`}>
                    {member.trustScore}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{member.occupation}</p>
              </button>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
