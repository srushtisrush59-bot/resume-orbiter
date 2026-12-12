"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Shield, Zap, Star, Users, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#0a0f0d] text-white selection:bg-terra-accent selection:text-black overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-terra-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto backdrop-blur-md bg-black/20 sticky top-0 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-terra-accent to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-terra-accent/20">
            <Bot className="text-black" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            OrbitHire
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="#features" className="hover:text-terra-accent transition-colors">Features</Link>
          <Link href="#solutions" className="hover:text-terra-accent transition-colors">Solutions</Link>
          <Link href="#pricing" className="hover:text-terra-accent transition-colors">Pricing</Link>
        </div>
        <Link 
          href="/dashboard"
          className="px-5 py-2.5 bg-white text-black rounded-full font-semibold hover:bg-terra-accent transition-all hover:scale-105 active:scale-95 shadow-xl"
        >
          Go to App
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-terra-accent mb-8 shadow-inner"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terra-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-terra-accent"></span>
          </span>
          AI-Powered Recruitment is here
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]"
        >
          Hire the <span className="text-terra-accent italic">Future</span> <br /> 
          with AI Intelligence.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          OrbitHire ATS combines deep data analysis with generative AI to help you find, vet, and hire top talent 10x faster.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link 
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-4 bg-terra-accent text-black rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(0,255,204,0.3)] transition-all hover:scale-105"
          >
            Start Hiring Now <ArrowRight size={20} />
          </Link>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
            Watch Demo
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-transparent to-transparent z-10" />
          <div className="rounded-2xl border border-white/10 overflow-hidden bg-black/40 backdrop-blur-xl shadow-2xl">
            <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <div className="p-4 md:p-8 aspect-video flex items-center justify-center bg-gradient-to-br from-terra-accent/5 to-blue-500/5">
               <div className="text-gray-500 font-mono text-sm">[ Dashboard Interface Visualization ]</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Built for Modern Teams</h2>
          <p className="text-gray-400">Everything you need to automate your hiring pipeline.</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: Bot, title: "AI Assistant", desc: "A personal recruiter available 24/7 to answer candidate questions and screen profiles." },
            { icon: Zap, title: "Fast Screening", desc: "Automate resume parsing and skill matching with 99% accuracy using custom LLMs." },
            { icon: Shield, title: "Bias Protection", desc: "Built-in fairness audits to ensure your hiring process is ethical and inclusive." },
            { icon: Users, title: "Team Collab", desc: "Real-time feedback loops and shared candidate scorecards for your entire team." },
            { icon: Star, title: "Candidate Exp", desc: "A premium, frictionless experience for candidates that reflects your brand." },
            { icon: CheckCircle2, title: "Smart Scheduling", desc: "AI-driven interview scheduling that syncs with everyone's calendar automatically." },
          ].map((f, i) => (
            <motion.div 
              key={i}
              variants={item}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-terra-accent/30 transition-all hover:bg-white/[0.07] group"
            >
              <div className="w-12 h-12 rounded-2xl bg-terra-accent/10 flex items-center justify-center text-terra-accent mb-6 group-hover:scale-110 transition-transform">
                <f.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Bot className="text-terra-accent" size={24} />
            <span className="text-xl font-bold tracking-tighter">OrbitHire</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 OrbitHire Intelligence. All rights reserved.</p>
          <div className="flex gap-6 text-gray-400">
             <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
             <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
             <Link href="#" className="hover:text-white transition-colors">Github</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
