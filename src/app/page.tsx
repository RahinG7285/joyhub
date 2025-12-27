"use client";

import { motion } from "framer-motion";
import { Smile, Heart, Calculator, Ghost, ArrowRight, Zap, Target, Star, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import JoyMeter from "@/components/JoyMeter";
import VentWall from "@/components/VentWall";

export default function Page() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-white text-slate-900 font-[var(--font-inter)]">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Heart fill="currentColor" size={18} />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">JoyHub</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
            <a href="#meter" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Joy Meter</a>
            <a href="#vent" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Vent Wall</a>
            <button className="btn-pro btn-primary scale-90">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient bg-dot-pattern pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold mb-6 border border-indigo-100">
              <Sparkles size={14} />
              <span>Premium Wellness Platform</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Invest in your <br />
              <span className="text-indigo-600">Happiness Daily.</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-lg mb-10 leading-relaxed font-medium">
              JoyHub provides professional-grade tools to measure, track, and boost your emotional well-being. Built for results, designed for peace.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => document.getElementById('meter')?.scrollIntoView({ behavior: 'smooth' })} className="btn-pro btn-primary py-4 px-8 text-lg">
                Start Analysis <ArrowRight size={20} />
              </button>
              <button className="btn-pro bg-white border border-slate-200 text-slate-700 py-4 px-8 text-lg hover:bg-slate-50">
                Learn Methodology
              </button>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                ))}
              </div>
              <p className="text-sm font-bold text-slate-500">
                Join <span className="text-slate-900">2,000+</span> individuals finding joy.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="pro-card p-4 bg-white/40 backdrop-blur-xl border-white relative z-10 w-full aspect-square md:aspect-video flex items-center justify-center overflow-hidden">
              <div className="text-center p-12">
                <div className="w-24 h-24 bg-indigo-600/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                  <Zap size={48} className="text-indigo-600" fill="currentColor" opacity={0.3} />
                </div>
                <h3 className="text-3xl font-black mb-4 italic">Optimized for Serenity.</h3>
                <div className="flex justify-center gap-2">
                  <div className="h-1.5 w-8 bg-indigo-600 rounded-full" />
                  <div className="h-1.5 w-8 bg-indigo-200 rounded-full" />
                  <div className="h-1.5 w-8 bg-indigo-200 rounded-full" />
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Everything you need to <span className="text-indigo-600 italic">feel better.</span></h2>
            <p className="text-slate-500 font-medium">A structured approach to emotional release and mood tracking.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Precise Analytics", desc: "Our algorithm provides data-driven insights into your current emotional state.", icon: <CheckCircle2 className="text-emerald-500" /> },
              { title: "Anonymous Release", desc: "A secure, encrypted space to vent your thoughts without judgment.", icon: <Target className="text-indigo-500" /> },
              { title: "Tailored Curation", desc: "Receive custom activities and sounds based on your specific results.", icon: <Star className="text-amber-500" /> },
            ].map((f, i) => (
              <div key={i} className="pro-card p-8 hover:bg-white">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Stage */}
      <section id="meter" className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 italic">Joy Meter Journey</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[11px]">System Protocol: Delta-01</p>
          </div>
          <JoyMeter />
        </div>
      </section>

      <section id="vent" className="section-padding bg-slate-50 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 italic">Social Vent Space</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[11px]">Anonymized Community Feed</p>
          </div>
          <VentWall />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Heart fill="currentColor" size={18} />
              </div>
              <span className="text-xl font-black tracking-tight">JoyHub</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              JoyHub is dedicated to making a happier planet, one analysis at a time. Professional tools for personal growth.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><a href="#" className="hover:text-white">Methodology</a></li>
              <li><a href="#" className="hover:text-white">Scientific Basis</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Community</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><a href="#" className="hover:text-white">Support Wall</a></li>
              <li><a href="#" className="hover:text-white">Daily Missions</a></li>
              <li><a href="#" className="hover:text-white">Global Joy Index</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          &copy; 2025 JoyHub Wellness Systems. All Joy Reserved.
        </div>
      </footer>

    </main>
  );
}
