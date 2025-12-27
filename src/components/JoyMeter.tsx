"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Sparkles, RefreshCcw, Heart, Coffee, Music, Sun, Zap, CheckCircle2 } from "lucide-react";

export default function JoyMeter() {
    const [text, setText] = useState("");
    const [result, setResult] = useState<{ percentage: number; message: string; prescription: string[] } | null>(null);
    const [isCalculating, setIsCalculating] = useState(false);

    const calculateJoy = () => {
        if (!text.trim()) return;
        setIsCalculating(true);

        setTimeout(() => {
            const positiveWords = ["happy", "good", "great", "mazay", "acha", "suoon", "khush", "enjoy", "smile", "love", "shukar", "behtreen", "zabardast"];
            const negativeWords = ["sad", "dukh", "thaka", "tired", "bad", "roona", "cry", "stress", "pareshan", "tension", "akela", "udar", "tension"];

            const words = text.toLowerCase().split(/\s+/);
            let score = 70;

            words.forEach(word => {
                if (positiveWords.includes(word)) score += 8;
                if (negativeWords.includes(word)) score -= 10;
            });

            const finalScore = Math.min(Math.max(score, 10), 100);

            let msg = "";
            let prescription: string[] = [];

            if (finalScore > 80) {
                msg = "Analysis Complete: High emotional frequency detected. Your joy level is exceptional today!";
                prescription = ["Express gratitude to a friend", "Indulge in a small reward", "Document this positive moment"];
            } else if (finalScore > 50) {
                msg = "Analysis Complete: Mood is balanced. A minor optimization is recommended for peak happiness.";
                prescription = ["Engage in 10 mins of activity", "Listen to an uplifting podcast", "Hydrate and take a deep breath"];
            } else {
                msg = "Analysis Complete: System recharge required. Your emotional levels are currently in recovery mode.";
                prescription = ["Practice mindfulness meditation", "Step away from all digital devices", "Remember: This is a temporary state"];
            }

            setResult({ percentage: finalScore, message: msg, prescription });
            setIsCalculating(false);
        }, 2000);
    };

    const reset = () => {
        setText("");
        setResult(null);
    };

    return (
        <div className="max-w-4xl mx-auto py-6">
            <div className="pro-card p-10 lg:p-14 relative overflow-hidden bg-white">

                <div className="flex items-center gap-4 mb-10 border-b border-slate-100 pb-6">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 border border-indigo-100">
                        <Calculator size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-800">Joy Meter</h2>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Scientific Well-being Analysis</p>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {!result ? (
                        <motion.div
                            key="input"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Daily Journal Entry</label>
                                <textarea
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    placeholder="Briefly describe your current state of mind. Our algorithm will process the emotional intent..."
                                    className="w-full h-48 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 transition-all outline-none text-base leading-relaxed resize-none shadow-inner"
                                />
                            </div>

                            <button
                                onClick={calculateJoy}
                                disabled={isCalculating || !text.trim()}
                                className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3
                  ${isCalculating || !text.trim() ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'btn-primary shadow-lg shadow-indigo-100'}
                `}
                            >
                                {isCalculating ? (
                                    <>
                                        <RefreshCcw className="animate-spin" size={16} />
                                        Processing Algorithm...
                                    </>
                                ) : (
                                    <>
                                        <Zap size={16} fill="currentColor" />
                                        Initialize Analysis
                                    </>
                                )}
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center"
                        >
                            <div className="flex flex-col md:flex-row items-center gap-12 justify-center mb-12">
                                <div className="relative w-48 h-48">
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle
                                            cx="96"
                                            cy="96"
                                            r="88"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            fill="transparent"
                                            className="text-slate-100"
                                        />
                                        <motion.circle
                                            cx="96"
                                            cy="96"
                                            r="88"
                                            stroke="currentColor"
                                            strokeWidth="12"
                                            fill="transparent"
                                            strokeDasharray={552.92}
                                            initial={{ strokeDashoffset: 552.92 }}
                                            animate={{ strokeDashoffset: 552.92 - (552.92 * result.percentage) / 100 }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="text-indigo-600"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-5xl font-black text-slate-800">{result.percentage}%</span>
                                        <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Index Score</span>
                                    </div>
                                </div>

                                <div className="text-left max-w-sm">
                                    <div className="inline-flex items-center gap-2 text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-4">
                                        <CheckCircle2 size={14} /> Analysis Certified
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight">{result.message}</h3>
                                </div>
                            </div>

                            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 mb-10 text-left">
                                <h4 className="flex items-center gap-2 text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">
                                    <Heart size={16} className="text-indigo-600" />
                                    Prescribed Actions
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {result.prescription.map((item, i) => (
                                        <div key={i} className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm hover:border-indigo-200 transition-colors">
                                            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide leading-relaxed">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={reset}
                                className="text-slate-400 hover:text-indigo-600 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 mx-auto transition-all"
                            >
                                <RefreshCcw size={14} />
                                New Analysis Session
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
