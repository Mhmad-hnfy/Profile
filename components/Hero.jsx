"use client";
import React from "react";
import { motion } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  Terminal,
  Code2,
  Rocket,
  Play,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import Projects from "./Projects";
import About from "./About";

const Whatsapp = ({ className, size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

function Hero() {
  const { heroData, loading } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-6 relative z-10"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            <Terminal className="text-indigo-500 relative" size={48} />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight">
              MH<span className="text-indigo-500">.dev</span>
            </h2>
            <div className="flex items-center gap-2 text-slate-500 text-sm font-mono">
              <span className="animate-spin w-3 h-3 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full" />
              <span>Initializng systems...</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="relative min-h-screen selection:bg-indigo-500/30">
      {/* Background Decor */}
      <div className="absolute inset-0 grid-bg z-0" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-1" />

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between w-full py-6 px-6 md:px-16 lg:px-24 xl:px-32">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group"
        >
          <div className="p-2 bg-indigo-600 rounded-lg group-hover:glow-shadow transition-all duration-300">
            <Terminal size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            MH<span className="text-indigo-500">.dev</span>
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-10">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors"
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <button className="hidden sm:flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium hover:border-indigo-500/50 transition-all">
            <Github size={18} />
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 glow-shadow px-6 py-2 rounded-full text-sm font-semibold transition-all active:scale-95">
            Hire Me
          </button>
        </motion.div>
      </nav>

      {/* Hero Content */}
      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-between pb-20 pt-10 px-6 md:px-16 lg:px-24 xl:px-32 gap-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-indigo-500/20 text-indigo-400 text-xs font-mono mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold leading-tight md:leading-[1.1] mb-6"
          >
            Engineer{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              {heroData.name}
            </span>
            <br />
            <span className="text-slate-400">{heroData.role}</span> Developer.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed mx-auto lg:mx-0"
          >
            {heroData.bio}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button className="group relative flex items-center gap-2 bg-indigo-600 px-8 py-4 rounded-xl font-bold hover:glow-shadow transition-all active:scale-95 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Start Project{" "}
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
            <button className="flex items-center gap-2 glass px-8 py-4 rounded-xl font-bold hover:bg-slate-800/50 transition-all border-slate-700/50">
              <Play size={20} className="fill-current" />
              Watch Demo
            </button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex items-center justify-center lg:justify-start gap-8"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-background bg-slate-800 flex items-center justify-center"
                >
                  <img
                    src={`https://i.pravatar.cc/150?u=${i}`}
                    alt=""
                    className="rounded-full w-full h-full object-cover"
                  />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-background bg-indigo-600 flex items-center justify-center text-xs font-bold">
                +10
              </div>
            </div>
            <p className="text-sm text-slate-500">
              Trusted by{" "}
              <span className="text-foreground font-semibold">10+ clients</span>
              <br /> worldwide
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex-1 relative"
        >
          {/* Mock Code Editor */}
          <div className="relative glass rounded-2xl p-1 overflow-hidden glow-shadow border-indigo-500/20 group">
            <div className="bg-[#0b1120] rounded-[14px] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#1e293b]/50 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="text-[10px] text-slate-400 font-mono ml-4 px-2 py-0.5 rounded bg-slate-800">
                  Portfolio.jsx
                </div>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed">
                <div className="flex gap-4">
                  <span className="text-slate-600">01</span>
                  <span>
                    <span className="text-pink-500">const</span>{" "}
                    <span className="text-indigo-400">developer</span> = &#123;
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">02</span>
                  <span className="pl-4">
                    <span className="text-indigo-400">name</span>:{" "}
                    <span className="text-emerald-400">'Mohamed Hanafy'</span>,
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">03</span>
                  <span className="pl-4">
                    <span className="text-indigo-400">role</span>:{" "}
                    <span className="text-emerald-400">
                      'Full Stack Engineer'
                    </span>
                    ,
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">04</span>
                  <span className="pl-4">
                    <span className="text-indigo-400">skills</span>: [
                    <span className="text-amber-400">'React'</span>,{" "}
                    <span className="text-amber-400">'Node'</span>,{" "}
                    <span className="text-amber-400">'Tailwind'</span>],
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">05</span>
                  <span className="pl-4">
                    <span className="text-indigo-400">passionate</span>:{" "}
                    <span className="text-amber-400">true</span>,
                  </span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">06</span>
                  <span>&#125;;</span>
                </div>
                <div className="flex gap-4 mt-4">
                  <span className="text-slate-600">07</span>
                  <span>
                    <span className="text-indigo-400">developer</span>.
                    <span className="text-indigo-400">
                      buildAwesomeProjects
                    </span>
                    ();
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Icons */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 p-4 glass rounded-2xl text-indigo-400"
            >
              <Code2 size={32} />
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-6 -left-6 p-4 glass rounded-2xl text-cyan-400"
            >
              <Rocket size={32} />
            </motion.div>
          </div>
        </motion.div>
      </main>

      {/* Sections */}
      <section id="about" className="relative z-10 py-24">
        <About />
      </section>

      <section
        id="projects"
        className="relative z-10 py-24 px-6 md:px-16 lg:px-24"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center text-4xl md:text-5xl font-bold mb-16"
        >
          Selected <span className="text-indigo-500">Works</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Projects />
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="relative z-10 py-12 border-t border-border mt-20"
      >
        <div className="px-6 md:px-16 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Terminal size={20} className="text-indigo-500" />
            <span className="font-bold">MH.dev</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/Mhmad-hnfy" target="_blank">
              <Github
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                size={20}
              />
            </a>
            <a href="https://www.linkedin.com/in/mohamed-hanafy-123456789/">
              <Linkedin
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                size={20}
              />
            </a>
            <a href="mailto:hmwhnfy3@gmail.com">
              <Mail
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                size={20}
              />
            </a>
            <a href="https://wa.me/201280062903" target="_blank">
              <Whatsapp
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                size={20}
              />
            </a>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Mohamed Hanafy. All rights reserved.
            •{" "}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Hero;
