"use client"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import MemorialLogo from "./MemorialLogo"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Home, Book, Heart, Compass, History, User } from "lucide-react"

export default function Navbar() {
    const pathname = usePathname()
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 100)
    })

    const navLinks = [
        { name: "الرئيسية", href: "/", icon: Home },
        { name: "الأذكار", href: "/athkar", icon: Book },
        { name: "الأدعية", href: "/duas", icon: Heart },
        { name: "الأحاديث", href: "/hadith", icon: History },
        { name: "المسبحة", href: "/masbaha", icon: Compass },
    ]

    return (
        <header className={`fixed top-0 left-0 right-0 z-[100] flex justify-center p-4 transition-all duration-500 ${isScrolled ? 'pt-2' : 'pt-6'}`}>
            <div className={`nav-pill flex items-center px-4 md:px-8 py-2 md:py-3 rounded-[2rem] gap-4 md:gap-12 transition-all duration-500 overflow-hidden ${isScrolled ? 'scale-95 shadow-2xl' : 'scale-100 shadow-xl'}`}>

                {/* Compact Logo inside Nav */}
                <Link href="/" className="flex items-center gap-2 border-l border-gray-100 pl-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 relative overflow-hidden rounded-full border border-[#c5a059]/30">
                        <img src="/logo.png" alt="Noor" className="object-cover" />
                    </div>
                    <span className="hidden md:block font-amiri font-bold text-xl text-[#1a1a1a]">نُور</span>
                </Link>

                <nav className="flex items-center gap-1 md:gap-4 overflow-x-auto no-scrollbar">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative px-3 py-2 rounded-xl flex items-center gap-2 group transition-all duration-300 ${isActive ? 'bg-[#c5a059]/10 text-[#c5a059]' : 'text-gray-500 hover:text-[#c5a059] hover:bg-gray-50'}`}
                            >
                                <link.icon size={18} className={`${isActive ? 'scale-110' : 'scale-100'} transition-transform`} />
                                <span className={`text-sm font-cairo font-bold whitespace-nowrap ${isActive ? 'block' : 'hidden md:block'}`}>
                                    {link.name}
                                </span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill-bg"
                                        className="absolute inset-0 bg-[#c5a059]/5 rounded-xl -z-10"
                                    />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                {/* User / Father Memorial Link */}
                <Link href="/father" className="border-r border-gray-100 pr-4 hidden md:flex items-center gap-2 text-gray-500 hover:text-[#c5a059] transition-colors">
                    <User size={18} />
                    <span className="text-xs font-bold font-cairo">ذكرى حامد</span>
                </Link>
            </div>
        </header>
    )
}
