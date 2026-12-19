"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
    { name: "Home", href: "/" },
    { name: "Explore Spaces", href: "/explore" },
    { name: "Products", href: "/products" },
    { name: "Our Work", href: "/our-work" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="relative z-50 border-b border-stone-200 bg-white">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"
            >
                <Link
                    href="/"
                    className="text-lg font-semibold tracking-[0.15em] text-stone-900"
                >
                    ROOMSCAPE STUDIOS
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navigation.map((item) => {
                        const active =
                            item.href === "/"
                                ? pathname === "/"
                                : pathname === item.href ||
                                  pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={`text-sm font-medium transition ${
                                    active
                                        ? "text-stone-900 underline underline-offset-8"
                                        : "text-stone-600 hover:text-stone-900"
                                }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    className="rounded-md p-2 text-stone-900 lg:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-stone-200 bg-white px-6 py-5 lg:hidden"
                >
                    <div className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm font-medium text-stone-700 hover:text-stone-900"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
