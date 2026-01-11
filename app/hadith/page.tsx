"use client"
import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion, AnimatePresence } from "framer-motion"
import { History, Sparkles, Star, Quote, ChevronLeft } from "lucide-react"
import Link from "next/link"

function HadithContent() {
    const searchParams = useSearchParams()
    const type = searchParams.get('type')
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`/api/hadith${type ? `?type=${type}` : ''}`)
            .then(res => res.json())
            .then(json => {
                setData(json)
                setLoading(false)
            })
    }, [type])

    return (
        <div className="max-w-6xl mx-auto px-6 pt-40 pb-32">
            <header className="mb-24 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex p-5 rounded-full bg-[#c5a059]/10 text-[#c5a059] mb-8"
                >
                    <History size={40} />
                </motion.div>

                <h1 className="text-5xl md:text-7xl font-amiri font-bold text-[#1a1a1a] mb-6">
                    أحاديث نبوية شريفة
                </h1>
                <p className="text-xl text-gray-500 font-amiri italic max-w-2xl mx-auto">
                    "مَنْ حَفِظَ عَلَى أُمَّتِي أَرْبَعِينَ حَدِيثًا فِيمَا يَنْفَعُهُمْ مِنْ أَمْرِ دِينِهِمْ بَعَثَهُ اللَّهُ يَوْمَ الْقِيَامَةِ فَقِيهًا عَالِمًا"
                </p>
            </header>

            {loading ? (
                <div className="flex flex-col items-center py-40 gap-4">
                    <div className="w-12 h-12 border-4 border-[#c5a059]/20 border-t-[#c5a059] rounded-full animate-spin" />
                    <span className="text-sm font-cairo text-gray-500 uppercase tracking-widest">تحميل أحاديث المصطفى ﷺ</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-12">
                    <AnimatePresence>
                        {data.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                className="relative p-10 md:p-16 rounded-[3rem] glass-premium group border-none shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <div className="absolute top-8 left-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Quote size={80} className="text-[#c5a059] rotate-180" />
                                </div>

                                <div className="relative z-10 text-right">
                                    <div className="flex items-center justify-end gap-3 mb-8">
                                        <span className="text-xs font-bold font-cairo text-[#c5a059] uppercase tracking-[3px] bg-[#c5a059]/5 px-3 py-1 rounded-full">{item.category}</span>
                                        <div className="h-[1px] w-12 bg-[#c5a059]/20" />
                                    </div>

                                    <h3 className="text-2xl font-amiri font-bold mb-8 text-[#1a1a1a]">
                                        {item.title}
                                    </h3>

                                    <p className="text-2xl md:text-4xl font-amiri leading-[1.8] mb-12 text-[#1a1a1a] arabic-glow-dark">
                                        {item.text}
                                    </p>

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-100">
                                        <div className="p-4 rounded-2xl bg-[#c5a059]/5 border-r-4 border-[#c5a059]/40">
                                            <p className="text-sm md:text-base text-gray-600 font-amiri italic">
                                                <span className="text-[#c5a059]/70 text-[10px] font-bold block mb-1">الرواية والمصدر:</span>
                                                {item.source}
                                            </p>
                                        </div>
                                        {item.virtue && (
                                            <div className="flex items-center gap-3 text-right">
                                                <p className="text-sm md:text-lg text-[#c5a059] font-amiri">
                                                    {item.virtue}
                                                </p>
                                                <Star size={16} className="text-[#c5a059]" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            <div className="mt-32 text-center">
                <Link href="/">
                    <motion.button
                        whileHover={{ x: -10 }}
                        className="inline-flex items-center gap-3 text-xl font-amiri text-gray-500 hover:text-[#c5a059] transition-colors"
                    >
                        <ChevronLeft size={24} />
                        <span>العودة للرئيسية</span>
                    </motion.button>
                </Link>
            </div>
        </div>
    )
}

export default function HadithPage() {
    return (
        <main className="min-h-screen relative overflow-hidden">
            <BackgroundAnimation />
            <Navbar />
            <Suspense fallback={<div className="pt-40 text-center">جاري التحميل...</div>}>
                <HadithContent />
            </Suspense>
            <Footer />
        </main>
    )
}
