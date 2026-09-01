"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/score", label: "Trust Score" },
    { href: "/community", label: "Community" },
    { href: "/apply", label: "Apply" },
    { href: "/repay", label: "Repay" },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                background: "rgba(10, 13, 18, 0.85)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
            }}
        >
            <div
                style={{
                    maxWidth: "1280px",
                    margin: "0 auto",
                    padding: "0 1rem",
                    height: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Logo */}
                <Link
                    href="/dashboard"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        textDecoration: "none",
                    }}
                >
                    <span
                        style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            background: "linear-gradient(135deg, #00e5a0, #3b7fff)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "16px",
                            fontWeight: "bold",
                            color: "#0a0d12",
                        }}
                    >
                        B
                    </span>
                    <span
                        style={{
                            fontWeight: 700,
                            fontSize: "18px",
                            color: "#fff",
                            letterSpacing: "-0.3px",
                        }}
                    >
                        Bharosa
                    </span>
                </Link>

                {/* Nav links */}
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    {navLinks.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    padding: "6px 14px",
                                    borderRadius: "8px",
                                    fontSize: "14px",
                                    fontWeight: active ? 600 : 400,
                                    color: active ? "#00e5a0" : "#9ca3af",
                                    background: active ? "rgba(0,229,160,0.08)" : "transparent",
                                    textDecoration: "none",
                                    transition: "all 0.15s ease",
                                }}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* User avatar */}
                <div
                    style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #00e5a0 0%, #3b7fff 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "13px",
                        fontWeight: "bold",
                        color: "#0a0d12",
                        cursor: "pointer",
                        border: "2px solid rgba(0,229,160,0.3)",
                    }}
                >
                    PM
                </div>
            </div>
        </nav>
    );
}
