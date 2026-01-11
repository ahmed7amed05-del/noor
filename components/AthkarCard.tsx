"use client"
import { useState } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Check, RotateCcw, Share2, Sparkles, Quote } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"

interface AthkarCardProps {
    id: string
    text: string
    count: number
    source: string
    reference?: string
    virtue?: string
    onComplete?: () => void
}

export default function AthkarCard({ id, text, count, source, reference, virtue, onComplete }: AthkarCardProps) {
    const [currentCount, setCurrentCount] = useState(0)
    const incrementTotal = useAppStore((state) => state.incrementTotal)
    const addCompletedThikr = useAppStore((state) => state.addCompletedThikr)
    const isDone = currentCount >= count

    // 3D Tilt Effect
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"])

    const handleMouseMove = (e: any) => {
        const rect = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - rect.left) / rect.width - 0.5)
        y.set((e.clientY - rect.top) / rect.height - 0.5)
    }

    const handleIncrement = () => {
        if (currentCount < count) {
            const newCount = currentCount + 1
            setCurrentCount(newCount)
            incrementTotal()
            if ('vibrate' in navigator) navigator.vibrate(40)
            if (newCount === count) {
                addCompletedThikr(id)
                if (onComplete) onComplete()
            }
        }
    }

    return (
        <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0) }}
            onClick={handleIncrement}
            className={`relative p-8 md:p-16 rounded-[3rem] transition-all duration-700 cursor-pointer overflow-hidden border border-gray-100 group ${isDone ? 'bg-[#c5a059]/5 grayscale-[0.2]' : 'glass-premium hover:shadow-2xl active:scale-[0.98]'
                }`}
        >
            {/* Background Decorative Quote */}
            <div className="absolute top-10 left-10 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                <Quote size={150} className="text-[#c5a059] rotate-180" />
            </div>

            <div style={{ transform: "translateZ(40px)" }} className="relative z-10">

                {/* Top Header */}
                <div className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full border border-[#c5a059]/30 flex items-center justify-center ${isDone ? 'bg-[#c5a059] text-white' : 'text-[#c5a059]'}`}>
                            {isDone ? <Check size={20} /> : <Sparkles size={18} className="animate-pulse" />}
                        </div>
                        <span className="text-[10px] md:text-xs font-cairo font-bold text-[#c5a059] uppercase tracking-[3px]">{source}</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <span className="text-4xl md:text-7xl font-mono font-bold text-[#1a1a1a] arabic-glow-dark">{currentCount}</span>
                            <span className="text-lg md:text-2xl text-gray-400 font-amiri ml-3">/ {count}</span>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); setCurrentCount(0); }}
                            className="p-3 hover:bg-rose-50 rounded-full transition-all text-gray-300 hover:text-rose-500"
                        >
                            <RotateCcw size={20} />
                        </button>
                    </div>
                </div>

                {/* The Thikr Text */}
                <div className="space-y-8">
                    <p className="text-2xl md:text-5xl font-amiri leading-[1.7] text-right text-[#1a1a1a] transition-all group-hover:text-[#c5a059] arabic-glow-dark">
                        {text}
                    </p>

                    <AnimatePresence>
                        {virtue && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-6 md:p-8 rounded-2xl bg-[#c5a059]/5 border-r-4 border-[#c5a059]/30 text-right backdrop-blur-sm"
                            >
                                <p className="text-sm md:text-lg text-gray-600 font-amiri italic leading-relaxed">
                                    <span className="text-[#c5a059]/70 text-[10px] font-bold block mb-2 uppercase tracking-widest font-cairo">فضل الذكر:</span>
                                    {virtue}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer Meta */}
                <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-between">
                    <Share2 size={20} className="text-gray-300 hover:text-[#c5a059] transition-colors" />
                    <p className="text-xs md:text-sm font-amiri text-gray-400 italic">
                        {reference}
                    </p>
                </div>
            </div>

            {/* Progress Line */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-50">
                <motion.div
                    animate={{ width: `${(currentCount / count) * 100}%` }}
                    className="h-full bg-gradient-to-r from-[#c5a059]/40 to-[#c5a059]"
                />
            </div>
        </motion.div>
    )
}
