"use client"
import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion } from "framer-motion"
import Link from "next/link"
import { useAppStore } from "@/store/useAppStore"
import { Sun, Moon, Heart, Compass, BookOpen, Star, Sparkles, MoveDown, History, ShieldCheck, Mic, BookText } from "lucide-react"

export default function Home() {
  const [greeting, setGreeting] = useState("السلام عليكم")
  const totalTasbih = useAppStore((state) => state.totalTasbih)
  const completedCount = useAppStore((state) => state.completedAthkar.length)

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 5 && hour < 12) setGreeting("صباحُ البركاتِ والأنوار")
    else if (hour >= 12 && hour < 17) setGreeting("طابَ يوْمُكم بذكرِ الله")
    else if (hour >= 17 && hour < 20) setGreeting("مَساءُ الرّحمةِ والسكينة")
    else setGreeting("ليلةٌ تُعانِق قُلوب الذاكرين")
  }, [])

  const categories = [
    { title: "أذكار الصباح", icon: Sun, color: "bg-orange-50", text: "text-orange-600", href: "/athkar?type=morning" },
    { title: "أذكار المساء", icon: Moon, color: "bg-indigo-50", text: "text-indigo-600", href: "/athkar?type=evening" },
    { title: "أحاديث نبوية", icon: History, color: "bg-amber-50", text: "text-amber-700", href: "/hadith" },
    { title: "المسبحة الذكية", icon: Compass, color: "bg-emerald-50", text: "text-emerald-700", href: "/masbaha" },
    { title: "أدعية من السنة", icon: Star, color: "bg-yellow-50", text: "text-yellow-600", href: "/duas?type=sunnah" },
    { title: "أسماء الله الحسنى", icon: BookText, color: "bg-blue-50", text: "text-blue-600", href: "/names" },
    { title: "الرقية الشرعية", icon: ShieldCheck, color: "bg-purple-50", text: "text-purple-600", href: "/ruqyah" },
    { title: "مناجاة القلوب", icon: Heart, color: "bg-rose-50", text: "text-rose-600", href: "/duas?type=hearts" },
  ]

  return (
    <main className="min-h-screen relative overflow-x-hidden flex flex-col">
      <BackgroundAnimation />
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-premium border border-[#c5a059]/20 mb-10 shadow-sm"
          >
            <Sparkles size={14} className="text-[#c5a059]" />
            <span className="text-[10px] md:text-xs font-cairo font-bold tracking-[6px] uppercase text-[#c5a059]">نُور الهدى للمؤمن</span>
          </motion.div>

          <h1 className="text-5xl md:text-[9rem] font-amiri font-bold mb-10 text-[#1a1a1a] leading-[1.2] italic arabic-glow-dark">
            {greeting}
          </h1>

          <div className="flex flex-wrap justify-center gap-10 md:gap-20 mt-12 scale-90 md:scale-100">
            <div className="text-center">
              <span className="block text-4xl md:text-7xl font-bold text-[#c5a059] mb-2">{totalTasbih.toLocaleString('ar-EG')}</span>
              <span className="text-xs md:text-sm font-cairo text-gray-500 uppercase tracking-widest">إجمالي التسبيحات</span>
              <div className="h-0.5 w-10 bg-[#c5a059]/30 mx-auto mt-3" />
            </div>
            <div className="text-center">
              <span className="block text-4xl md:text-7xl font-bold text-[#c5a059] mb-2">{completedCount.toLocaleString('ar-EG')}</span>
              <span className="text-xs md:text-sm font-cairo text-gray-500 uppercase tracking-widest">أذكار مكتملة</span>
              <div className="h-0.5 w-10 bg-[#c5a059]/30 mx-auto mt-3" />
            </div>
          </div>
        </motion.div>

        <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 3, repeat: Infinity }} className="mt-24 opacity-20">
          <MoveDown size={28} />
        </motion.div>
      </section>

      {/* Modern Categories Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="flex items-center justify-between mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-amiri font-bold text-[#1a1a1a]">أبـواب الخير</h2>
          <div className="h-[1px] flex-grow mx-8 bg-gray-100 hidden md:block" />
          <div className="text-sm font-cairo font-bold text-[#c5a059] cursor-pointer hover:underline uppercase tracking-wide">استعرض الكل</div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10">
          {categories.map((cat, idx) => (
            <Link key={idx} href={cat.href}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.08)" }}
                className="group h-48 md:h-64 glass-premium rounded-[2.5rem] p-6 md:p-10 flex flex-col items-center justify-center text-center gap-4 md:gap-6 border-transparent hover:border-[#c5a059]/30 transition-all duration-500"
              >
                <div className={`w-12 h-12 md:w-20 md:h-20 rounded-2xl ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                  <cat.icon size={32} className={`${cat.text} md:w-10 md:h-10`} />
                </div>
                <h3 className="text-lg md:text-2xl font-amiri font-bold text-[#1a1a1a] tracking-tight">{cat.title}</h3>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Memorial Highlight Section (Lighter Design) */}
      <section className="max-w-7xl mx-auto px-6 py-40">
        <Link href="/father">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative p-12 md:p-24 rounded-[4rem] bg-[#1a1a1a] text-[#fdfbf7] overflow-hidden shadow-3xl group"
          >
            {/* 3D Moving Light (Cleaned) */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#c5a059]/10 blur-[150px] -z-0 pointer-events-none group-hover:bg-[#c5a059]/20 transition-all duration-1000" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border border-[#c5a059]/40 flex items-center justify-center mb-10 overflow-hidden bg-black">
                <img src="/logo.png" alt="Memorial" className="opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>

              <span className="text-[10px] md:text-xs font-cairo font-bold tracking-[10px] uppercase text-gray-500 mb-6 block">صدقة جارية مباركة</span>

              <h2 className="text-4xl md:text-8xl font-amiri font-bold mb-10 leading-tight">
                الحاج حامد يوسف أبو شقة
                <span className="block text-xl md:text-3xl opacity-60 mt-4 italic">رَحِمَهُ اللهُ ورَفَعَ دَرَجاته في عِلّيّين</span>
              </h2>

              <p className="text-lg md:text-2xl text-gray-400 font-amiri italic max-w-3xl mb-12 leading-relaxed">
                هذا العملُ ثمرةُ حُبٍّ ووفاء، جعلهُ الله في ميزانِ حسناتِ والدِنا ونفعَ به المسلِمين في كُلِّ بِقاع الأرض.
              </p>

              <button className="px-12 py-4 bg-[#c5a059] text-white font-bold rounded-2xl text-xl font-cairo hover:scale-110 active:scale-95 transition-all shadow-lg hover:shadow-[#c5a059]/40">
                افتح صفحة الدعاء والصدقة
              </button>
            </div>
          </motion.div>
        </Link>
      </section>

      <Footer />
    </main>
  )
}
