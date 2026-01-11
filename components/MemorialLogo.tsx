"use client"
import { motion } from "framer-motion"
import Image from "next/image"

export default function MemorialLogo() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex flex-col items-center group cursor-pointer"
        >
            <div className="relative w-24 h-24 md:w-32 md:h-32 transition-transform duration-700 group-hover:scale-110">
                {/* Outer Glow Ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-2 border border-primary/20 rounded-full"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-4 border-2 border-dashed border-primary/10 rounded-full"
                />

                {/* Calligraphy Image */}
                <div className="absolute inset-0 rounded-full overflow-hidden border border-primary/30 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                    <Image
                        src="/logo.png"
                        alt="نور - الخط العربي"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>

            {/* Modern Text Tag */}
            <motion.div
                className="mt-3 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <div className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm">
                    <h2 className="text-[10px] md:text-sm font-amiri font-bold text-reveal whitespace-nowrap">
                        الحاج حامد يوسف أبو شقة - رحمه الله
                    </h2>
                </div>
            </motion.div>
        </motion.div>
    )
}
