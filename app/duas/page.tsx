"use client"
import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Sparkles, Star, Quote, ChevronLeft } from "lucide-react"
import Link from "next/link"

function DuasContent() {
    const searchParams = useSearchParams()
    const type = searchParams.get('type')
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`/api/duas${type ? `?type=${type}` : ''}`)
            .then(res => res.json())
            .then(json => {
                setData(json)
                setLoading(false)
            })
    }, [type])

    return (
        <div className="max-w-6xl mx-auto px-6 pt-48 pb-32">
            <header className="mb-24 text-center relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex p-6 rounded-full bg-rose-50 text-rose-500 mb-10 shadow-sm"
                >
                    <Heart size={48} fill="currentColor" />
                </motion.div>

                <h1 className="text-5xl md:text-7xl font-amiri font-bold text-[#1a1a1a] mb-8 italic">
                    مناجاةُ القلوب
                </h1>
                <p className="text-xl text-gray-500 font-amiri italic max-w-2xl mx-auto leading-relaxed">
                    "وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ". مختارات من الأدعية المستجابة من الكتاب والسنة.
                </p>
            </header>

            {loading ? (
                <div className="flex flex-col items-center py-40 gap-8">
                    <div className="w-12 h-12 border-4 border-[#c5a059]/10 border-t-[#c5a059] rounded-full animate-spin" />
                    <span className="text-sm font-cairo text-gray-400 uppercase tracking-widest">تفتح أبواب السماء.. جاري التحميل</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-16">
                    <AnimatePresence>
                        {data.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="relative group p-12 md:p-20 rounded-[4rem] glass-premium overflow-hidden border-none shadow-sm hover:shadow-2xl transition-all duration-700"
                            >
                                <div className="absolute top-10 left-10 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Quote size={120} className="text-[#c5a059]" />
                                </div>

                                <div className="relative z-10 text-right">
                                    <div className="flex items-center justify-end gap-4 mb-10">
                                        <span className="text-xs font-bold font-cairo text-rose-500 uppercase tracking-[4px] bg-rose-50 px-3 py-1 rounded-full">{item.category}</span>
                                        <div className="h-[1px] w-20 bg-gray-100" />
                                    </div>

                                    <h3 className="text-2xl md:text-3xl text-[#c5a059] font-amiri font-bold mb-10">
                                        {item.title}
                                    </h3>

                                    <p className="text-3xl md:text-6xl font-amiri leading-[1.8] mb-16 text-[#1a1a1a] arabic-glow-dark italic">
                                        {item.text}
                                    </p>

                                    <div className="flex items-center justify-between pt-12 border-t border-gray-100">
                                        <div className="flex gap-8">
                                            <motion.button whileHover={{ scale: 1.2 }} className="text-gray-300 hover:text-rose-500 transition-colors">
                                                <Heart size={24} />
                                            </motion.button>
                                            <motion.button whileHover={{ scale: 1.2 }} className="text-gray-300 hover:text-[#c5a059] transition-colors">
                                                <Sparkles size={24} />
                                            </motion.button>
                                        </div>
                                        <span className="text-lg text-gray-400 font-amiri italic">
                                            {item.source}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            <div className="mt-40 text-center">
                <Link href="/">
                    <motion.button
                        whileHover={{ x: -10 }}
                        className="inline-flex items-center gap-3 text-xl font-amiri text-gray-400 hover:text-[#c5a059] transition-colors"
                    >
                        <ChevronLeft size={24} />
                        <span>العودة للرئيسية</span>
                    </motion.button>
                </Link>
            </div>
        </div>
    )
}

export default function DuasPage() {
    return (
        <main className="min-h-screen relative overflow-hidden">
            <BackgroundAnimation />
            <Navbar />
            <Suspense fallback={<div className="pt-40 text-center">Loading...</div>}>
                <DuasContent />
            </Suspense>
            <Footer />
        </main>
    )
}
