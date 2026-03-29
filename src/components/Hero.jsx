import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const roles = [
  'Cross-chain Protocols',
  'Blockchain Infrastructure',
  'Smart Contract Systems',
  'DeFi Payment Rails',
  'Web3 Architecture',
]

function useTypewriter(words, typeSpeed = 75, deleteSpeed = 40, pause = 1800) {
  const [idx, setIdx]       = useState(0)
  const [text, setText]     = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[idx]
    let timeout

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIdx(prev => (prev + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText(deleting
          ? word.substring(0, text.length - 1)
          : word.substring(0, text.length + 1)
        )
      }, deleting ? deleteSpeed : typeSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, idx, words, typeSpeed, deleteSpeed, pause])

  return text
}

const chains = ['Ethereum', 'Base', 'Solana', 'Hedera', 'Hyperledger']

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* Animated gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="blob absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full bg-violet-700/20 blur-[100px]" />
        <div className="blob blob-delay-2 absolute top-[40%] right-[5%] w-[400px] h-[400px] rounded-full bg-cyan-600/15 blur-[100px]" />
        <div className="blob blob-delay-4 absolute bottom-[10%] left-[30%] w-[350px] h-[350px] rounded-full bg-indigo-600/15 blur-[100px]" />
        <div className="blob blob-delay-6 absolute top-[5%] right-[30%] w-[280px] h-[280px] rounded-full bg-purple-500/10 blur-[80px]" />
      </div>

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.5) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-emerald-500/25 mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
          <span className="text-sm text-emerald-400 font-medium font-mono">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h1 className="font-display font-bold leading-none tracking-tight mb-4">
            <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] gradient-text">
              Kedar
            </span>
            <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] text-slate-50">
              Patil
            </span>
          </h1>
        </motion.div>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-display text-lg sm:text-xl md:text-2xl text-slate-400 mb-5 h-8 flex items-center justify-center gap-2"
        >
          <span>I build</span>
          <span className="text-violet-400 font-semibold min-w-[2px]">
            {typed}
            <span className="cursor-blink text-violet-300">|</span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Blockchain & Backend Engineer crafting production-grade Web3 systems —
          from cross-chain bridges and streaming protocols to gasless payment rails
          that just&nbsp;work.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_8px_30px_rgba(124,58,237,0.3)] hover:shadow-[0_8px_40px_rgba(124,58,237,0.5)] hover:-translate-y-0.5"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl glass border border-slate-700/60 hover:border-violet-500/40 text-slate-300 hover:text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            <Mail size={16} />
            Get In Touch
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-center gap-5 mb-14"
        >
          <a
            href="https://github.com/kedarbpatil46"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-500 hover:text-slate-200 transition-colors text-sm font-mono"
          >
            <Github size={18} />
            GitHub
          </a>
          <span className="text-slate-700">·</span>
          <a
            href="https://www.linkedin.com/in/kedar-patil-650b7921b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-500 hover:text-slate-200 transition-colors text-sm font-mono"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
        </motion.div>

        {/* Chain row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <span className="text-xs text-slate-600 font-mono mr-1">// ecosystems</span>
          {chains.map(chain => (
            <span
              key={chain}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-500 glass border border-white/5"
            >
              {chain}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={15} />
        </motion.div>
      </motion.div>
    </section>
  )
}
