import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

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

const chainColors = {
  Ethereum:    'bg-indigo-500/15 text-indigo-300 border-indigo-500/25',
  Base:        'bg-blue-500/15 text-blue-300 border-blue-500/25',
  Solana:      'bg-purple-500/15 text-purple-300 border-purple-500/25',
  Hedera:      'bg-teal-500/15 text-teal-300 border-teal-500/25',
  Hyperledger: 'bg-slate-500/15 text-slate-300 border-slate-500/25',
}

const phases = [
  {
    period: 'Jul 2025 — Present',
    duration: '9 months',
    role: 'Blockchain Developer',
    company: 'Rejolut — A GenAI & Web3 Company',
    location: 'Navi Mumbai',
    projects: [
      {
        name: 'TagoCash',
        type: 'Crypto P2P Payments App',
        status: 'current',
        chains: ['Solana', 'Ethereum'],
        bullets: [
          'Building USDC on Solana as the primary in-app currency with fiat-like UX',
          'Designed cross-chain conversion pipeline: PYUSD → USDC on Ethereum → USDC on Solana',
          'Implemented EIP-2616 off-chain permit signatures for gasless approvals',
          'Integrated Circle Mint + Coinbase Swap API for cross-chain settlement',
          'Admin gas sponsorship across all blockchain interactions',
        ],
        tech: ['NestJS', 'Solidity', 'Ethers.js', 'Solana', 'Circle Mint', 'Coinbase API', 'PostgreSQL', 'Prisma'],
      },
      {
        name: 'Osmium',
        type: 'Token Streaming Protocol',
        chains: ['Hedera'],
        bullets: [
          'Per-second token streaming with configurable rates and durations',
          'Smart contracts that lock total amounts and expose time-based claimable balances',
          'Signature-based authorization to minimize on-chain approvals',
          'Stablecoin wrapping into platform-native HTS tokens for ecosystem scalability',
          'Gasless wallet login — fully abstracting transaction fees from users',
        ],
        tech: ['Solidity', 'Hedera', 'HTS', 'Hedera SDK', 'NestJS', 'PostgreSQL'],
      },
      {
        name: 'DrGreen',
        type: 'Global Commerce Platform',
        chains: ['Ethereum'],
        bullets: [
          'Country-based currency localization — USD prices dynamically converted to local currencies',
          'PgPay integration: users pay in local currency, admin settles in USD',
          'Multi-currency reconciliation and financial reporting backend',
        ],
        tech: ['NestJS', 'PostgreSQL', 'Prisma', 'PgPay'],
      },
    ],
  },
  {
    period: 'Jan 2025 — Jun 2025',
    duration: '6 months',
    role: 'Blockchain Developer',
    company: 'Rejolut — A GenAI & Web3 Company',
    location: 'Navi Mumbai',
    projects: [
      {
        name: 'AstraNova',
        type: 'Cross-Chain Bridge (Ethereum ↔ Base)',
        chains: ['Ethereum', 'Base'],
        impact: '40–60% gas cost reduction via batch minting',
        bullets: [
          'Production ERC-20 bridge using lock/mint and burn/unlock mechanics',
          'Audited RVV smart contracts for security, gas efficiency, and architecture',
          'NestJS relayer service for on-chain event monitoring and cross-chain execution',
          'Batch minting and unlock — 40–60% gas cost reduction in high-volume ops',
          'Retry-safe, idempotent workflows via cron jobs and event indexing',
        ],
        tech: ['Solidity', 'Ethers.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Hardhat', 'Docker'],
      },
      {
        name: 'Trichomia',
        type: 'Regulated Cannabis Marketplace & Escrow',
        chains: ['Hedera'],
        bullets: [
          'Milestone-based USDC escrow system supporting full and milestone-wise payouts',
          'Upgradeable escrow smart contracts with platform fee and admin approval logic',
          'Venly custodial wallet integration — wallet creation, lifecycle, and transaction execution',
          'Solved Venly\'s lack of Hedera contract support by constructing and signing raw payloads',
          'Admin-sponsored gas (HBAR) and account abstraction for seamless UX',
        ],
        tech: ['Solidity', 'Hedera', 'HTS', 'Hedera SDK', 'NestJS', 'Venly', 'PostgreSQL', 'Prisma'],
      },
      {
        name: 'PeerPay',
        type: 'P2P Loan Mandate Platform — Nigeria',
        chains: ['Hyperledger'],
        bullets: [
          'Backend for automated loan mandates enabling financial access for Nigerian users',
          'Mandate execution on a private Hyperledger Fabric network — immutable, auditable',
          'Transactionally safe NestJS services with Prisma ORM',
          'Dockerized deployments for reproducible private-network environments',
        ],
        tech: ['NestJS', 'PostgreSQL', 'Prisma', 'Docker', 'Hyperledger Fabric'],
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-pad max-w-7xl mx-auto">

      <FadeUp>
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-violet-400 text-sm">02.</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-100">Experience</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>
      </FadeUp>

      {/* Company header */}
      <FadeUp delay={0.05}>
        <div className="flex items-start gap-4 mb-12">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-[0_4px_20px_rgba(124,58,237,0.4)]">
            <span className="text-white font-display font-bold text-sm">R</span>
          </div>
          <div>
            <h3 className="font-display font-semibold text-xl text-slate-100">Rejolut</h3>
            <p className="text-slate-400 text-sm">1 year 3 months · Navi Mumbai, Maharashtra, India</p>
          </div>
        </div>
      </FadeUp>

      {/* Timeline */}
      <div className="relative pl-6 border-l border-violet-500/20 space-y-16">

        {phases.map((phase, pi) => (
          <FadeUp key={pi} delay={pi * 0.1}>
            <div className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-[1.6rem] top-1 w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(124,58,237,0.7)] ring-2 ring-violet-500/20" />

              {/* Phase header */}
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-md text-xs font-mono bg-violet-500/10 text-violet-300 border border-violet-500/20 mb-2">
                  {phase.period} · {phase.duration}
                </span>
                <h4 className="font-display font-semibold text-lg text-slate-200">{phase.role}</h4>
              </div>

              {/* Projects */}
              <div className="space-y-6">
                {phase.projects.map((proj, i) => (
                  <motion.div
                    key={proj.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="glass rounded-2xl p-6 border border-indigo-500/10 glass-hover"
                  >
                    {/* Project header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h5 className="font-display font-semibold text-slate-100 text-base">
                            {proj.name}
                          </h5>
                          {proj.status === 'current' && (
                            <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Current
                            </span>
                          )}
                          {proj.impact && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-400 border border-amber-500/20">
                              {proj.impact}
                            </span>
                          )}
                        </div>
                        <p className="text-slate-500 text-sm">{proj.type}</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.chains.map(c => (
                          <span key={c} className={`px-2.5 py-0.5 text-xs rounded-md border font-medium ${chainColors[c] ?? 'bg-slate-500/15 text-slate-300 border-slate-500/25'}`}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-1.5 mb-4">
                      {proj.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2 text-slate-400 text-sm leading-relaxed">
                          <span className="text-violet-500 mt-1.5 flex-shrink-0">▸</span>
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tech pills */}
                    <div className="flex flex-wrap gap-2">
                      {proj.tech.map(t => (
                        <span key={t} className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-800/60 text-slate-400 font-mono border border-slate-700/50">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>
        ))}

        {/* Education node */}
        <FadeUp delay={0.2}>
          <div className="relative">
            <div className="absolute -left-[1.6rem] top-1 w-3 h-3 rounded-full bg-slate-600 ring-2 ring-slate-600/20" />
            <div className="glass rounded-2xl p-6 border border-slate-700/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-display font-semibold text-slate-200">Vellore Institute of Technology</h4>
                  <p className="text-slate-500 text-sm">B.Tech, Computer Science · 2021 – 2025</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-slate-500 font-mono">
                  <span className="px-2 py-1 rounded glass border border-white/5">VIT Blockchain Club — Tech Core</span>
                  <span className="px-2 py-1 rounded glass border border-white/5">ISTE — Core Committee</span>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  )
}
