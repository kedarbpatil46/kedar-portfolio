import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const categories = [
  {
    label: 'Blockchain',
    color: 'violet',
    icon: '⛓',
    skills: ['Ethereum', 'Solana', 'Hedera', 'Base', 'Hyperledger Fabric'],
  },
  {
    label: 'Smart Contracts',
    color: 'indigo',
    icon: '📜',
    skills: ['Solidity', 'Upgradeable Proxies', 'ERC-20 / 721 / 1155 / 4626', 'EIP-2616', 'Escrow Systems', 'Token Streaming', 'Cross-chain Bridges'],
  },
  {
    label: 'Backend',
    color: 'blue',
    icon: '⚙️',
    skills: ['NestJS', 'PostgreSQL', 'Prisma ORM', 'Docker', 'Redis / BullMQ', 'Node.js'],
  },
  {
    label: 'Web3 & Payments',
    color: 'cyan',
    icon: '💸',
    skills: ['Ethers.js', 'Circle Mint', 'Coinbase API', 'USDC / PYUSD', 'Venly', 'Gas Sponsorship', 'Account Abstraction', 'Solana Web3.js'],
  },
  {
    label: 'EVM Internals',
    color: 'purple',
    icon: '🔬',
    skills: ['Storage Layout', 'Merkle Trees & Proofs', 'On/Off-chain Verification', 'Gas Optimization', 'Public/Private Key Infra'],
  },
  {
    label: 'Infra & Tooling',
    color: 'teal',
    icon: '🛠',
    skills: ['Hardhat', 'Cron Jobs', 'Event Indexing', 'Docker Compose', 'Idempotent Workflows'],
  },
  {
    label: 'Currently Learning',
    color: 'orange',
    icon: '🦀',
    skills: ['Rust', 'Solana Programs', 'Anchor Framework'],
    learning: true,
  },
]

const colorMap = {
  violet: {
    header:  'text-violet-400',
    pill:    'bg-violet-500/10 text-violet-300 border-violet-500/20 hover:border-violet-400/40',
    card:    'border-violet-500/15',
    dot:     'bg-violet-500',
  },
  indigo: {
    header:  'text-indigo-400',
    pill:    'bg-indigo-500/10 text-indigo-300 border-indigo-500/20 hover:border-indigo-400/40',
    card:    'border-indigo-500/15',
    dot:     'bg-indigo-500',
  },
  blue: {
    header:  'text-blue-400',
    pill:    'bg-blue-500/10 text-blue-300 border-blue-500/20 hover:border-blue-400/40',
    card:    'border-blue-500/15',
    dot:     'bg-blue-500',
  },
  cyan: {
    header:  'text-cyan-400',
    pill:    'bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:border-cyan-400/40',
    card:    'border-cyan-500/15',
    dot:     'bg-cyan-500',
  },
  purple: {
    header:  'text-purple-400',
    pill:    'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:border-purple-400/40',
    card:    'border-purple-500/15',
    dot:     'bg-purple-500',
  },
  teal: {
    header:  'text-teal-400',
    pill:    'bg-teal-500/10 text-teal-300 border-teal-500/20 hover:border-teal-400/40',
    card:    'border-teal-500/15',
    dot:     'bg-teal-500',
  },
  orange: {
    header:  'text-orange-400',
    pill:    'bg-orange-500/10 text-orange-300 border-orange-500/20 hover:border-orange-400/40 animate-pulse',
    card:    'border-orange-500/15',
    dot:     'bg-orange-500',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad max-w-7xl mx-auto">

      <FadeUp>
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-violet-400 text-sm">04.</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-100">Skills</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
        </div>
      </FadeUp>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat, i) => {
          const c = colorMap[cat.color]
          return (
            <FadeUp key={cat.label} delay={i * 0.07}>
              <div className={`glass rounded-2xl p-6 border ${c.card} glass-hover h-full`}>
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="text-lg">{cat.icon}</span>
                  <h3 className={`font-display font-semibold text-sm uppercase tracking-wider ${c.header}`}>
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors duration-200 cursor-default ${c.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {cat.learning && (
                  <p className="text-slate-600 text-xs mt-3 font-mono">// actively upskilling</p>
                )}
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
