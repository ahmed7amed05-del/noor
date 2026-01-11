"use client"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function BackgroundAnimation() {
    const [particles, setParticles] = useState<any[]>([])

    useEffect(() => {
        const newParticles = Array.from({ length: 25 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 2,
            duration: Math.random() * 15 + 10,
        }))
        setParticles(newParticles)
    }, [])

    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-[#fdfbf7]">
            {/* Soft Ambient Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 30, 0],
                    y: [0, -20, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-[#f5f0e8] opacity-60 blur-[100px]"
            />

            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    x: [0, -40, 0],
                    y: [0, 30, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-[#e9e2d5] opacity-50 blur-[120px]"
            />

            {/* Floating Sparkles */}
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-[#c5a059] opacity-[0.15]"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                    }}
                    animate={{
                        y: [0, -40, 0],
                        opacity: [0.1, 0.4, 0.1],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Light Spiritual Pattern */}
            <div className="absolute inset-0 spiritual-pattern-light pointer-events-none" />
        </div>
    )
}
