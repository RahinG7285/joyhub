"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Ghost, Shield, MessageCircle, Heart, Share2 } from "lucide-react";

export default function VentWall() {
    const [vent, setVent] = useState("");
    const [posted, setPosted] = useState(false);

    const handlePost = () => {
        if (!vent.trim()) return;
        setPosted(true);
        setTimeout(() => {
            setVent("");
            setPosted(false);
        }, 5000);
    };

    return (
        <div className="max-w-4xl mx-auto py-4">
            <div className="pro-card bg-white p-8 lg:p-12 border-slate-100 shadow-xl overflow-hidden relative">

                {/* Verification Badge */}
                <div className="absolute top-8 right-8 flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100">
                    <Shield size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Encrypted & Anonymous</span>
                </div>

                <div className="flex items-start gap-4 mb-10">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                        <MessageCircle size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-800">Support Wall</h2>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Post-Session Release Protocol</p>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {!posted ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                            className="space-y-6"
                        >
                            <div className="relative group">
                                <textarea
                                    value={vent}
                                    onChange={(e) => setVent(e.target.value)}
                                    placeholder="Type your burdens here. Upon submission, they will be processed and anonymized for communal healing..."
                                    className="w-full h-48 p-8 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 transition-all text-slate-700 italic placeholder:text-slate-300 resize-none font-medium"
                                />
                                <div className="absolute bottom-4 right-6 flex items-center gap-2 text-slate-300 pointer-events-none">
                                    <Share2 size={14} />
                                    <span className="text-[10px] uppercase font-bold tracking-widest">Safe Network</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest max-w-[200px]">
                                    By posting, you agree to our community standards for kindness.
                                </div>
                                <button
                                    onClick={handlePost}
                                    disabled={!vent.trim()}
                                    className="btn-pro btn-primary h-14 px-8 shadow-lg shadow-indigo-100 disabled:opacity-30 flex items-center gap-3"
                                >
                                    <Send size={18} />
                                    Post Anonymously
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-10"
                        >
                            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-8 text-indigo-600 border border-indigo-100 shadow-inner">
                                <Heart className="animate-pulse" size={40} fill="currentColor" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-2">Burdens Released.</h3>
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Encryption Hash: SUCCESS_0X24</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Community Feed Mockup */}
                {!posted && (
                    <div className="mt-16 pt-10 border-t border-slate-50 opacity-40">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-2 w-24 bg-slate-100 rounded-full" />
                            <div className="h-10 w-full bg-slate-50 rounded-xl" />
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="h-2 w-32 bg-slate-100 rounded-full" />
                            <div className="h-16 w-full bg-slate-50 rounded-xl" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
