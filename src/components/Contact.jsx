import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Linkedin, Github, Phone, ArrowUpRight } from 'lucide-react'

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

const socials = [
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+91 81045 05869',
    href: 'tel:+918104505869',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'kedar-patil',
    href: 'https://www.linkedin.com/in/kedar-patil-650b7921b',
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    value: 'kedarbpatil46',
    href: 'https://github.com/kedarbpatil46',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-700/15 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">

        <FadeUp>
          <div className="flex items-center gap-4 mb-16 max-w-7xl mx-auto">
            <span className="font-mono text-violet-400 text-sm">05.</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-100">Contact</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h3 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Let's Build{' '}
            <span className="gradient-text">Something</span>
            <br />
            <span className="text-slate-300">Real.</span>
          </h3>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="text-slate-400 text-lg mb-12 leading-relaxed max-w-xl mx-auto">
            Open to remote opportunities in Web3, FinTech, and infrastructure engineering.
            Whether you're building a protocol, a product, or something in between — let's talk.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <a
            href="mailto:kedarbpatil64@gmail.com"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-lg transition-all duration-300 shadow-[0_8px_40px_rgba(124,58,237,0.35)] hover:shadow-[0_12px_50px_rgba(124,58,237,0.55)] hover:-translate-y-1 mb-12"
          >
            <Mail size={20} />
            kedarbpatil64@gmail.com
            <ArrowUpRight size={18} className="opacity-70" />
          </a>
        </FadeUp>

        <FadeUp delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3 rounded-xl glass border border-slate-700/40 hover:border-violet-500/40 text-slate-400 hover:text-slate-200 transition-all duration-300 text-sm font-medium group"
              >
                <span className="text-violet-400 group-hover:text-violet-300 transition-colors">
                  {s.icon}
                </span>
                {s.value}
              </a>
            ))}
          </div>
        </FadeUp>

      </div>
    </section>
  )
}
