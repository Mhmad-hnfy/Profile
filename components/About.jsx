"use client";
import React from "react";
import { motion } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { Zap, Layout, Cpu, ShieldCheck } from "lucide-react";

export default function About() {
  const { aboutData } = usePortfolio();

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  const getIcon = (name) => {
    switch (name) {
      case "Zap":
        return <Zap size={20} className="text-amber-400" />;
      case "Layout":
        return <Layout size={20} className="text-indigo-400" />;
      case "Cpu":
        return <Cpu size={20} className="text-cyan-400" />;
      default:
        return <ShieldCheck size={20} className="text-emerald-400" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          {aboutData.title}
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          {aboutData.description}
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-center gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative flex-1 group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-3xl blur-2xl group-hover:opacity-75 transition-opacity" />
          <img
            className="relative rounded-2xl border border-white/10 shadow-2xl glass w-full object-cover aspect-[4/3]"
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
            alt="Coding Workspace"
          />
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border-white/10 shadow-xl hidden md:block">
            <div className="flex items-center gap-4 mb-2">
              <ShieldCheck size={24} className="text-emerald-400" />
              <span className="font-bold">Quality Guaranteed</span>
            </div>
            <p className="text-xs text-slate-400">
              Industry standard practices & clean code.
            </p>
          </div>
        </motion.div>

        <div className="flex-1 space-y-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              Cutting-edge solutions for modern web challenges.
            </h3>
            <p className="text-slate-400 leading-relaxed">
              With a deep understanding of the full development lifecycle, I
              specialize in bridging the gap between complex backend logic and
              beautiful frontend experiences.
            </p>
          </div>

          <div className="grid gap-8">
            {aboutData.features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={featureVariants}
                className="flex gap-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl glass border-white/10 flex items-center justify-center group-hover:border-indigo-500/50 transition-colors">
                  {getIcon(feature.icon)}
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 group-hover:text-indigo-400 transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
