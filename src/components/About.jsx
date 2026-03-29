import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Briefcase, Zap } from 'lucide-react'

const stats = [
  { value: '1+',  label: 'Year Professional Experience' },
  { value: '6',   label: 'Production Systems Shipped' },
  { value: '4',   label: 'Blockchain Ecosystems' },
  { value: '10+', label: 'Protocol Integrations' },
]

const interests = ['Blockchain Infrastructure', 'Cross-chain Interoperability', 'DeFi & Payment Primitives', 'Rust & Solana Programs']

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-pad max-w-7xl mx-auto">

      {/* Section title */}
      <FadeUp>
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-violet-400 text-sm">01.</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-100">About</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>
      </FadeUp>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {stats.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.08}>
            <div className="glass rounded-2xl p-6 text-center glass-hover border border-indigo-500/10 h-full">
              <div className="font-display font-bold text-4xl gradient-text mb-2">{s.value}</div>
              <div className="text-slate-400 text-sm leading-snug">{s.label}</div>
            </div>
          </FadeUp>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">

        {/* Bio */}
        <FadeUp delay={0.1}>
          <div className="space-y-4 text-slate-400 text-[15px] leading-7">
            <p>
              I'm a <span className="text-slate-200 font-medium">Blockchain & Backend Engineer</span> with
              production experience building Web3 and FinTech systems across Ethereum, Hedera, and Solana.
            </p>
            <p>
              Since joining <span className="text-violet-400 font-medium">Rejolut</span> in January 2025,
              I've shipped ERC-20 cross-chain bridges, token streaming protocols, regulated escrow
              systems, and a full-stack crypto P2P payments app — solving real problems like gas
              abstraction, custodial wallet limitations, and cross-chain settlement reliability.
            </p>
            <p>
              I care deeply about <span className="text-slate-200 font-medium">security, correctness,
              and UX</span> — especially abstracting blockchain complexity away from end users through
              account abstraction and admin-sponsored gas models.
            </p>
            <p>
              Currently upskilling in <span className="text-cyan-400 font-medium">Rust</span> and going
              deeper into Solana program development. On the side, I build websites for local businesses
              in Thane — because good tech should serve everyone.
            </p>

            <div className="flex flex-col gap-2 pt-2">
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPin size={14} className="text-violet-400" />
                Mumbai (Thane), India &nbsp;·&nbsp; Open to remote opportunities
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Briefcase size={14} className="text-violet-400" />
                Blockchain Developer @ Rejolut · Navi Mumbai
              </div>
            </div>

            {/* Interests */}
            <div className="pt-4">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-mono mb-3">
                <Zap size={12} className="text-violet-400" />
                Particularly interested in
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map(t => (
                  <span key={t} className="px-3 py-1.5 text-xs rounded-lg glass border border-violet-500/15 text-violet-300 font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Photo + Terminal card */}
        <FadeUp delay={0.2}>
          <div className="flex flex-col gap-5">

          {/* Photo */}
          <div className="relative w-fit mx-auto lg:mx-0">
            {/* Glow ring */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-500 opacity-60 blur-sm" />
            <div className="relative w-52 h-52 rounded-2xl overflow-hidden border-2 border-white/10">
              <img
                src="/profile.jpg"
                alt="Kedar Patil"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Status dot */}
            <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 px-2.5 py-1 rounded-full glass border border-emerald-500/30 text-[11px] text-emerald-400 font-medium shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available
            </div>
          </div>

          {/* Terminal card */}
          <div className="glass rounded-2xl overflow-hidden border border-indigo-500/15 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            {/* Terminal title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="text-xs text-slate-500 font-mono ml-2">kedar@blockchain ~ </span>
            </div>

            {/* Code content */}
            <div className="p-6 font-mono text-sm leading-6">
              <div className="text-slate-500">// who.am.i</div>
              <div className="mt-3">
                <span className="text-violet-400">const</span>{' '}
                <span className="text-cyan-400">developer</span>{' '}
                <span className="text-slate-400">= {'{'}</span>
              </div>

              <div className="pl-5 space-y-1 mt-1">
                <div>
                  <span className="text-blue-300">name</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-400">"Kedar Patil"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div>
                  <span className="text-blue-300">role</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-400">"Blockchain Developer"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div>
                  <span className="text-blue-300">company</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-400">"Rejolut"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div>
                  <span className="text-blue-300">chains</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-slate-300">[</span>
                  <span className="text-emerald-400">"ETH"</span>
                  <span className="text-slate-600">, </span>
                  <span className="text-emerald-400">"Solana"</span>
                  <span className="text-slate-600">, </span>
                  <span className="text-emerald-400">"Hedera"</span>
                  <span className="text-slate-300">]</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div>
                  <span className="text-blue-300">learning</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-orange-400">"Rust + Solana Programs"</span>
                  <span className="text-slate-600">,</span>
                </div>
                <div>
                  <span className="text-blue-300">status</span>
                  <span className="text-slate-500">: </span>
                  <span className="text-emerald-400">"open to opportunities"</span>
                </div>
              </div>

              <div className="mt-1">
                <span className="text-slate-400">{'}'}</span>
              </div>

              <div className="mt-4 text-slate-600">
                <span className="text-violet-400">{'>'}</span>
                {'  '}
                <span className="cursor-blink text-slate-300">_</span>
              </div>
            </div>
          </div>
          </div> {/* end flex col */}
        </FadeUp>

      </div>
    </section>
  )
}
