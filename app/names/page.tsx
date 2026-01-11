"use client"
import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion } from "framer-motion"
import { BookText } from "lucide-react"

export default function NamesPage() {
    const [names, setNames] = useState<any[]>([])

    useEffect(() => {
        fetch('/api/names')
            .then(res => res.json())
            .then(setNames)
    }, [])

    return (
        <main className="min-h-screen relative overflow-hidden">
            <BackgroundAnimation />
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 pt-48 pb-32">
                <header className="mb-24 text-center">
                    <div className="inline-flex p-5 rounded-full bg-blue-50 text-blue-600 mb-8">
                        <BookText size={40} />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-amiri font-bold text-[#1a1a1a] mb-6">أسماء الله الحسنى</h1>
                    <p className="text-xl text-gray-500 font-amiri italic max-w-2xl mx-auto">
                        "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا"
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {names && names.length > 0 ? names.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="glass-premium p-8 rounded-[2.5rem] text-center flex flex-col items-center gap-4 group"
                        >
                            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                                <span className="text-2xl font-amiri font-bold">{item.name}</span>
                            </div>
                            <p className="text-lg font-amiri text-gray-600 leading-relaxed">{item.meaning}</p>
                        </motion.div>
                    )) : (
                        <div className="col-span-full text-center py-20 text-gray-400">جاري تحميل الأسماء العلوية...</div>
                    )}
                </div>
            </div>

            <Footer />
        </main>
    )
}
