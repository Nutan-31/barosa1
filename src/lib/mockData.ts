export const currentUser = {
    id: "u1",
    name: "Priya Mehta",
    occupation: "Vegetable Vendor",
    location: "Nashik, Maharashtra",
    phone: "+91 98765 43210",
    trustScore: 82,
    grade: "A",
    memberSince: "January 2024",
    totalBorrowed: 47000,
    totalRepaid: 32000,
    activeLoans: 1,
    vouchers: 5,
};

export const trustFactors = [
    { label: "Utility Payments", score: 88, color: "#00e5a0", weight: "25%" },
    { label: "Community Trust", score: 79, color: "#3b7fff", weight: "30%" },
    { label: "Trade Network", score: 85, color: "#f5a623", weight: "20%" },
    { label: "Repay History", score: 92, color: "#00e5a0", weight: "15%" },
    { label: "Social Vouching", score: 70, color: "#c084fc", weight: "10%" },
];

export const vouchers = [
    { id: "v1", name: "Rajan Kumar", occupation: "Grain Merchant", score: 88, relation: "Market neighbour, 3 years" },
    { id: "v2", name: "Sunita Devi", occupation: "Flower Vendor", score: 76, relation: "Same market, 2 years" },
    { id: "v3", name: "Karthik S.", occupation: "Fruit Seller", score: 81, relation: "Childhood friend" },
    { id: "v4", name: "Meena Verma", occupation: "Dairy Farmer", score: 74, relation: "Neighbour, 5 years" },
    { id: "v5", name: "Arjun Patel", occupation: "Tea Stall Owner", score: 79, relation: "Market neighbour, 1 year" },
];

export const activeLoans = [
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

export const loanHistory = [
    { id: "h1", amount: 8000, purpose: "Stock purchase", lender: "Meena V.", status: "repaid", date: "Aug 2024" },
    { id: "h2", amount: 12000, purpose: "Equipment repair", lender: "Sunita D.", status: "repaid", date: "Nov 2024" },
    { id: "h3", amount: 5000, purpose: "Festival stock", lender: "Karthik S.", status: "repaid", date: "Jan 2025" },
];

export const availableLenders = [
    {
        id: "r1",
        name: "Ravi Sharma",
        avatar: "RS",
        location: "Pune, Maharashtra",
        available: 50000,
        rate: 8.5,
        minScore: 70,
        loansGiven: 12,
        successRate: 98,
    },
    {
        id: "r2",
        name: "Ananya Iyer",
        avatar: "AI",
        location: "Bengaluru, Karnataka",
        available: 25000,
        rate: 9.0,
        minScore: 65,
        loansGiven: 7,
        successRate: 100,
    },
    {
        id: "r3",
        name: "Deepak Nair",
        avatar: "DN",
        location: "Mumbai, Maharashtra",
        available: 100000,
        rate: 7.5,
        minScore: 75,
        loansGiven: 24,
        successRate: 96,
    },
];

export const communityNodes = [
    { id: 0, name: "Priya M.", score: 82, x: 300, y: 200, color: "#00e5a0", isUser: true },
    { id: 1, name: "Rajan K.", score: 88, x: 480, y: 120, color: "#3b7fff" },
    { id: 2, name: "Sunita D.", score: 76, x: 160, y: 130, color: "#f5a623" },
    { id: 3, name: "Karthik S.", score: 81, x: 460, y: 300, color: "#c084fc" },
    { id: 4, name: "Meena V.", score: 74, x: 180, y: 310, color: "#34d399" },
    { id: 5, name: "Arjun P.", score: 79, x: 330, y: 360, color: "#f87171" },
    { id: 6, name: "Fatima B.", score: 91, x: 600, y: 220, color: "#3b7fff" },
    { id: 7, name: "Rohan J.", score: 68, x: 80, y: 230, color: "#f5a623" },
    { id: 8, name: "Lakshmi N.", score: 85, x: 550, y: 380, color: "#00e5a0" },
];

export const communityEdges = [
    { from: 0, to: 1, weight: 0.9 },
    { from: 0, to: 2, weight: 0.85 },
    { from: 0, to: 3, weight: 0.8 },
    { from: 0, to: 4, weight: 0.75 },
    { from: 0, to: 5, weight: 0.7 },
    { from: 1, to: 6, weight: 0.95 },
    { from: 1, to: 3, weight: 0.6 },
    { from: 2, to: 7, weight: 0.5 },
    { from: 3, to: 8, weight: 0.85 },
    { from: 6, to: 8, weight: 0.7 },
];