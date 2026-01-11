"use client"
import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Sparkles } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"

export default function MasbahaPage() {
    const [count, setCount] = useState(0)
    const incrementTotal = useAppStore((state) => state.incrementTotal)

    const handleTap = () => {
        setCount(prev => prev + 1)
        incrementTotal()
        if ('vibrate' in navigator) navigator.vibrate(50)
    }

    return (
        <main className="min-h-screen relative flex flex-col">
            <BackgroundAnimation />
            <Navbar />

            <div className="flex-grow pt-48 pb-20 px-6 flex flex-col items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center w-full max-w-2xl"
                >
                    <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full glass-premium border border-[#c5a059]/20 mb-10 shadow-sm">
                        <Sparkles size={16} className="text-[#c5a059]" />
                        <span className="text-[10px] font-cairo font-bold tracking-[6px] uppercase text-[#c5a059]">المسبحة الإلكترونية</span>
                    </div>

                    <h1 className="text-4xl md:text-7xl font-amiri font-bold mb-16 text-[#1a1a1a] italic arabic-glow-dark">ذِكْرٌ يَرْفَعُ الدَّرَجَاتِ</h1>

                    <div className="relative inline-block mt-6">
                        <motion.div
                            whileTap={{ scale: 0.92 }}
                            onClick={handleTap}
                            className="w-80 h-80 md:w-[500px] md:h-[500px] rounded-full glass-premium shadow-2xl flex flex-col items-center justify-center cursor-pointer border-8 border-white/50 hover:border-[#c5a059]/10 transition-all duration-700 group relative"
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={count}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -20, opacity: 0 }}
                                    className="relative z-10 flex flex-col items-center"
                                >
                                    <span className="text-8xl md:text-[11rem] font-mono font-bold text-[#1a1a1a] arabic-glow-dark">
                                        {count.toLocaleString('ar-EG')}
                                    </span>
                                    <span className="text-[10px] md:text-xs text-gray-400 mt-4 font-cairo uppercase tracking-[8px] font-bold">انقر للذكر</span>
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>

                        <motion.button
                            whileHover={{ rotate: 180, scale: 1.1 }}
                            onClick={() => setCount(0)}
                            className="absolute -top-4 -right-4 p-5 glass-premium rounded-full shadow-lg text-gray-300 hover:text-rose-500 transition-all z-20"
                        >
                            <RotateCcw size={24} />
                        </motion.button>
                    </div>

                    <div className="mt-24 p-10 md:p-14 glass-premium rounded-[3rem] border-none relative overflow-hidden group shadow-sm">
                        <p className="text-xs font-cairo font-bold text-[#c5a059]/60 mb-6 uppercase tracking-[10px]">نورُ اللسان</p>
                        <div className="text-2xl md:text-5xl text-[#1a1a1a] font-amiri font-bold leading-relaxed italic arabic-glow-dark">
                            سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.. سُبْحَانَ اللَّهِ الْعَظِيمِ
                        </div>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </main>
    )
}
