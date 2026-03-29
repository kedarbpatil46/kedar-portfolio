import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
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

const projects = [
  {
    name: 'TagoCash',
    tagline: 'Crypto P2P Payments App',
    status: 'current',
    chains: ['Solana', 'Ethereum'],
    gradient: 'from-violet-600/20 via-purple-600/10 to-transparent',
    glow: 'rgba(124,58,237,0.15)',
    description:
      'Crypto P2P payments using USDC on Solana as the primary currency. Designed a PYUSD → USDC cross-chain pipeline with EIP-2616 gasless approvals and admin gas sponsorship — delivering a fully fiat-like UX.',
    impact: 'Zero gas friction for end users',
    tech: ['NestJS', 'Solidity', 'Ethers.js', 'Solana', 'Circle Mint', 'Coinbase API', 'PostgreSQL'],
  },
  {
    name: 'AstraNova',
    tagline: 'ERC-20 Cross-Chain Bridge',
    chains: ['Ethereum', 'Base'],
    gradient: 'from-blue-600/20 via-cyan-600/10 to-transparent',
    glow: 'rgba(37,99,235,0.15)',
    description:
      'Production-grade ERC-20 bridge between Ethereum and Base using lock/mint + burn/unlock mechanics. NestJS relayer with batch processing for 40–60% gas reduction and retry-safe idempotent workflows.',
    impact: '40–60% gas reduction via batching',
    tech: ['Solidity', 'Ethers.js', 'NestJS', 'PostgreSQL', 'Hardhat', 'Docker'],
  },
  {
    name: 'Osmium',
    tagline: 'Token Streaming Protocol',
    chains: ['Hedera'],
    gradient: 'from-teal-600/20 via-emerald-600/10 to-transparent',
    glow: 'rgba(20,184,166,0.15)',
    description:
      'Per-second token streaming protocol on Hedera. Smart contracts expose time-based claimable balances, with gasless wallet login and stablecoin wrapping into platform-native HTS tokens.',
    impact: 'Real-time value transfer, zero onboarding friction',
    tech: ['Solidity', 'Hedera', 'HTS', 'Hedera SDK', 'NestJS', 'PostgreSQL'],
  },
  {
    name: 'Trichomia',
    tagline: 'Regulated Escrow Marketplace',
    chains: ['Hedera'],
    gradient: 'from-emerald-600/20 via-green-600/10 to-transparent',
    glow: 'rgba(16,185,129,0.15)',
    description:
      'Milestone-based USDC escrow for regulated cannabis commerce. Solved Venly\'s lack of Hedera contract support by constructing raw transaction payloads. Admin-sponsored HBAR gas via account abstraction.',
    impact: 'Compliant cross-border transactions, no crypto knowledge needed',
    tech: ['Solidity', 'Hedera', 'HTS', 'NestJS', 'Venly', 'PostgreSQL'],
  },
  {
    name: 'PeerPay',
    tagline: 'P2P Loan Mandate Platform',
    chains: ['Hyperledger'],
    gradient: 'from-orange-600/20 via-amber-600/10 to-transparent',
    glow: 'rgba(234,88,12,0.12)',
    description:
      'Backend for automated loan mandates on a private Hyperledger Fabric network for Nigerian users. Immutable, auditable mandate execution with transactionally safe NestJS services and Docker deployments.',
    impact: 'Secure mandates, no public chain reliance',
    tech: ['NestJS', 'PostgreSQL', 'Prisma', 'Docker', 'Hyperledger Fabric'],
  },
  {
    name: 'DrGreen',
    tagline: 'Global Commerce Platform',
    chains: ['Ethereum'],
    gradient: 'from-lime-600/20 via-green-600/10 to-transparent',
    glow: 'rgba(101,163,13,0.12)',
    description:
      'Country-based currency localization engine for a global commerce platform. USD-listed prices dynamically converted to local currencies. PgPay integration with multi-currency reconciliation and reporting.',
    impact: 'Improved conversions via localized pricing',
    tech: ['NestJS', 'PostgreSQL', 'Prisma', 'PgPay'],
  },
]

const chainColors = {
  Ethereum:    'bg-indigo-500/15 text-indigo-300 border-indigo-500/20',
  Base:        'bg-blue-500/15 text-blue-300 border-blue-500/20',
  Solana:      'bg-purple-500/15 text-purple-300 border-purple-500/20',
  Hedera:      'bg-teal-500/15 text-teal-300 border-teal-500/20',
  Hyperledger: 'bg-slate-500/15 text-slate-300 border-slate-500/20',
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad max-w-7xl mx-auto">

      <FadeUp>
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-violet-400 text-sm">03.</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-100">Projects</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>
        <p className="text-slate-500 text-sm mb-16 ml-10">
          All projects are production systems built at Rejolut — private repos.
        </p>
      </FadeUp>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.map((proj, i) => (
          <FadeUp key={proj.name} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="group relative glass rounded-2xl p-6 border border-indigo-500/10 hover:border-indigo-500/30 flex flex-col h-full overflow-hidden transition-all duration-300"
              style={{
                boxShadow: 'none',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = `0 8px 40px ${proj.glow}`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Gradient top accent */}
              <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${proj.gradient} pointer-events-none`} />

              <div className="relative z-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-lg text-slate-100">{proj.name}</h3>
                      {proj.status === 'current' && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 text-xs">{proj.tagline}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {proj.chains.map(c => (
                      <span key={c} className={`px-2 py-0.5 text-[10px] rounded border font-medium ${chainColors[c] ?? ''}`}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                  {proj.description}
                </p>

                {/* Impact */}
                <div className="flex items-center gap-2 text-xs text-violet-400 font-medium mb-4 px-3 py-2 rounded-lg bg-violet-500/8 border border-violet-500/15">
                  <span className="text-violet-500">◆</span>
                  {proj.impact}
                </div>

                {/* Tech */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map(t => (
                    <span key={t} className="px-2 py-1 text-[10px] rounded-md bg-slate-800/60 text-slate-400 font-mono border border-slate-700/40">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
