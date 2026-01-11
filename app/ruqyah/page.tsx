"use client"
import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion } from "framer-motion"
import { ShieldCheck, Sparkles } from "lucide-react"

export default function RuqyahPage() {
    const [data, setData] = useState<any[]>([])

    useEffect(() => {
        fetch('/api/ruqyah')
            .then(res => res.json())
            .then(setData)
    }, [])

    return (
        <main className="min-h-screen relative overflow-hidden">
            <BackgroundAnimation />
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 pt-48 pb-32">
                <header className="mb-24 text-center">
                    <div className="inline-flex p-5 rounded-full bg-purple-50 text-purple-600 mb-8">
                        <ShieldCheck size={40} />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-amiri font-bold text-[#1a1a1a] mb-6">الرقية الشرعية</h1>
                    <p className="text-xl text-gray-500 font-amiri italic max-w-2xl mx-auto">
                        "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ"
                    </p>
                </header>

                <div className="space-y-12">
                    {data.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-premium p-10 md:p-16 rounded-[3rem] border-none shadow-sm"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                    <Sparkles size={20} />
                                </div>
                                <h3 className="text-2xl md:text-3xl font-amiri font-bold text-[#1a1a1a]">{item.title}</h3>
                            </div>
                            <p className="text-2xl md:text-5xl font-amiri leading-[1.8] text-[#1a1a1a] text-right arabic-glow-dark mb-8">
                                {item.text}
                            </p>
                            <div className="pt-6 border-t border-gray-100">
                                <span className="text-sm font-cairo text-purple-600 font-bold uppercase tracking-widest">{item.virtue}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    )
}
