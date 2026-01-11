"use client"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackgroundAnimation from "@/components/BackgroundAnimation"
import { motion } from "framer-motion"
import { Share2, Printer, ScrollText, Star } from "lucide-react"

export default function FatherPrayer() {
    const prayer = `اللهم يا حنان يا منان، يا واسع الغفران، اغفر لعبدك الحاج حامد يوسف وارحمه، وعافه واعف عنه، وأكرم نزله، ووسع مدخله، واغسله بالماء والثلج والبرد، ونقه من الذنوب والخطايا كما ينقى الثوب الأبيض من الدنس.

اللهم يا رب العالمين، اجعل قبره روضة من رياض الجنة، ولا تجعله حفرة من حفر النار. اللهم املأ قبره بالرضا والنور والفسحة والسرور.

اللهم إنه نزل بك وأنت خير منزول به، وأصبح فقيراً إلى رحمتك وأنت غني عن عذابه. اللهم إن كان محسناً فزد في إحسانه، وإن كان مسيئاً فتجاوز عن سيئاته.

اللهم طيب ثراه، وأكرم مثواه، واجعل الجنة مستقرة ومأواه. اللهم اربط على قلوب أهله ومحبيه، واجمعهم به في جنات النعيم على سرر متقابلين.

اللهم يمن كتابه، ويسر حسابه، وثقل بالحسنات ميزانه، وثبت على الصراط أقدامه، وأسكنه في أعلى الجنات بجوار حبيبك ومصطفاك صلى الله عليه وسلم.

اللهم تقبل منه صالح الأعمال، وتجاوز عن الهفوات والزلات، واجعله ممن يناديهم ملائكتك: (يا أيتها النفس المطمئنة ارجعي إلى ربك راضية مرضية فادخلي في عبادي وادخلي جنتي).`

    return (
        <main className="min-h-screen relative flex flex-col">
            <BackgroundAnimation />
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 pt-48 pb-32 flex-grow">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-24 relative"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="inline-flex p-6 rounded-full bg-amber-50 text-[#c5a059] mb-10 shadow-sm"
                    >
                        <Star size={48} fill="currentColor" />
                    </motion.div>

                    <h1 className="text-4xl md:text-8xl font-amiri font-bold text-[#1a1a1a] mb-8 italic leading-tight">
                        رَوْحٌ وَرَيْحَانٌ <br /> لِرُوحِ الْوَالِدِ الْغَالِي
                    </h1>

                    <div className="flex flex-col items-center gap-4">
                        <span className="text-3xl md:text-6xl text-[#c5a059] font-amiri font-bold arabic-glow-dark">
                            الحاج حامد يوسف أبو شقة
                        </span>
                        <span className="text-lg md:text-2xl text-gray-500 font-amiri italic">رحمه الله وجعل الجنة مستقره ومأواه</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    <div className="relative glass-premium p-10 md:p-24 rounded-[3.5rem] border-none shadow-xl hover:shadow-2xl transition-all duration-700">
                        <div className="absolute top-10 right-10 opacity-5">
                            <ScrollText size={80} className="text-[#c5a059]" />
                        </div>

                        <div className="leading-[2.2] md:leading-[2.5] text-2xl md:text-5xl font-amiri text-right whitespace-pre-wrap text-[#1a1a1a] italic arabic-glow-dark">
                            {prayer}
                        </div>

                        <div className="mt-24 flex flex-wrap justify-center gap-8">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-4 px-10 py-4 bg-[#c5a059] text-white rounded-2xl shadow-lg transition-all font-cairo text-lg font-bold"
                            >
                                <Share2 size={24} />
                                مشاركة الأجر
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => window.print()}
                                className="flex items-center gap-4 px-10 py-4 border-2 border-[#c5a059]/30 text-[#c5a059] rounded-2xl transition-all font-cairo text-lg font-bold"
                            >
                                <Printer size={24} />
                                حفظ كصدقة
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                <div className="mt-32 text-center pb-20">
                    <p className="text-2xl md:text-4xl font-amiri text-gray-400 italic border-t border-gray-100 pt-16">
                        "إنَّ لِلَّهِ ما أخَذَ، ولَهُ ما أعْطَى، وكُلُّ شيءٍ عِنْدَهُ بأَجَلٍ مُسَمًّى.."
                    </p>
                </div>
            </div>

            <Footer />
        </main>
    )
}
