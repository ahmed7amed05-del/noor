"use client"
import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import AthkarCard from "@/components/AthkarCard"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, ArrowLeft } from "lucide-react"
import Link from "next/link"

function AthkarContent() {
    const searchParams = useSearchParams()
    const type = searchParams.get('type') || 'morning'
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`/api/athkar?type=${type}`)
            .then(res => res.json())
            .then(json => {
                setData(json)
                setLoading(false)
            })
    }, [type])

    const typeNames: Record<string, string> = {
        morning: "أذكار الصباح",
        evening: "أذكار المساء",
        sleep: "أذكار النوم",
        after_prayer: "أذكار بعد الصلاة",
        waking_up: "أذكار الاستيقاظ",
        general: "أذكار عامة",
        travel: "أذكار السفر",
        distress: "الكرب والضيق"
    }

    return (
        <div className="max-w-6xl mx-auto px-6 pt-48 pb-32">
            <header className="mb-24 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex p-5 rounded-full bg-[#c5a059]/10 text-[#c5a059] mb-8"
                >
                    <Sparkles size={40} />
                </motion.div>

                <h1 className="text-5xl md:text-7xl font-amiri font-bold text-[#1a1a1a] mb-6">
                    {typeNames[type] || "أنوار الذكر"}
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl text-gray-400 font-amiri italic max-w-2xl mx-auto"
                >
                    نهجُ الصالحين، وزادُ الموقنين. طاب لسانك بذكر الرحمن.
                </motion.p>
            </header>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-40 gap-8">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 border-4 border-secondary/30 border-t-secondary rounded-full"
                    />
                    <span className="text-xl font-cairo text-secondary animate-pulse uppercase tracking-widest">جاري فتح أبواب الذكر</span>
                </div>
            ) : (
                <div className="space-y-20">
                    <AnimatePresence>
                        {data.map((item, idx) => (
                            <motion.div
                                key={`${type}-${idx}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: idx * 0.05 }}
                            >
                                <AthkarCard
                                    id={`${type}-${idx}`}
                                    text={item.text}
                                    count={item.count}
                                    source={item.source}
                                    reference={item.reference}
                                    virtue={item.virtue}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-40 text-center">
                <Link href="/">
                    <motion.button
                        whileHover={{ x: -10 }}
                        className="inline-flex items-center gap-4 text-2xl font-amiri text-secondary hover:text-primary dark:hover:text-white transition-colors"
                    >
                        <ArrowLeft size={32} />
                        <span>العودة للرئيسية</span>
                    </motion.button>
                </Link>
            </div>
        </div>
    )
}

export default function AthkarPage() {
    return (
        <main className="min-h-screen relative overflow-hidden">
            <BackgroundAnimation />
            <Navbar />
            <Suspense fallback={<div className="pt-80 text-center">Loading...</div>}>
                <AthkarContent />
            </Suspense>
            <Footer />
        </main>
    )
}
