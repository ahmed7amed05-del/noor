"use client"
import Link from "next/link"
import MemorialLogo from "./MemorialLogo"
import { Heart, Mail, Instagram, Facebook, Sparkles } from "lucide-react"

export default function Footer() {
    return (
        <footer className="relative mt-40 pt-32 pb-16 border-t border-gray-100 overflow-hidden bg-white/30">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 relative z-10">

                {/* Brand */}
                <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-right">
                    <MemorialLogo />
                    <p className="mt-10 text-xl font-amiri text-gray-500 italic max-w-md leading-relaxed">
                        "اللهمَّ اجعل هذا العملَ سِراجاً مُنيراً لوالدِنا، ونُوراً يَسعى بينَ يديهِ وفي ميزانِ حسناته."
                    </p>

                    <div className="mt-10 border-t border-gray-100 pt-6">
                        <span className="text-xs font-cairo font-bold uppercase tracking-[3px] text-[#c5a059]">Programmer: Ahmed Hamed</span>
                    </div>

                </div>

                {/* Links */}
                <div className="text-center lg:text-right">
                    <h4 className="text-[#c5a059] font-bold font-cairo uppercase tracking-[4px] mb-10 text-xs">أبوابُ النُور</h4>
                    <ul className="space-y-6">
                        {['الرئيسية', 'الأذكار', 'الأدعية', 'الأحاديث'].map((item) => (
                            <li key={item}>
                                <Link href="#" className="text-gray-400 hover:text-[#c5a059] transition-all duration-300 font-cairo text-sm font-bold tracking-wide">{item}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Social */}
                <div className="text-center lg:text-right">
                    <h4 className="text-[#c5a059] font-bold font-cairo uppercase tracking-[4px] mb-10 text-xs">تواصل معنا</h4>
                    <div className="flex justify-center lg:justify-end gap-6">
                        {[Mail, Instagram, Facebook].map((Icon, i) => (
                            <div key={i} className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-[#c5a059] hover:bg-white border border-transparent hover:border-[#c5a059]/20 transition-all cursor-pointer shadow-sm">
                                <Icon size={20} />
                            </div>
                        ))}
                    </div>
                    <div className="mt-10 flex items-center justify-center lg:justify-end gap-3 text-gray-400">
                        <span className="font-cairo text-[10px] tracking-widest font-bold uppercase">دعاؤكم يحيي الأثر</span>
                        <Sparkles size={14} className="text-[#c5a059] animate-pulse" />
                    </div>
                </div>

            </div>

            <div className=" max-w-7xl mx-auto px-6 mt-32 pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-3 text-gray-400">
                    <Heart size={16} className="text-rose-400 fill-current animate-pulse" />
                    <span className="font-cairo text-[10px] tracking-[6px] uppercase font-bold">جميع الحقوق لروح الفقيد الغالي</span>
                </div>

                <div className="text-[10px] font-cairo tracking-[8px] uppercase text-gray-300 font-bold">
                    © {new Date().getFullYear()} الحاج حامد يوسف أبو شقة - رحمه الله
                </div>
            </div>
        </footer>
    )
}
