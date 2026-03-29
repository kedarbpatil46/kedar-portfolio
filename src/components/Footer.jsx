import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-display font-bold text-lg gradient-text">KP.</div>

        <p className="text-slate-600 text-xs font-mono text-center">
          © {new Date().getFullYear()} Kedar Patil · Built with React + Vite + Tailwind
        </p>

        <div className="flex items-center gap-4">
          <a href="https://github.com/kedarbpatil46" target="_blank" rel="noopener noreferrer"
            className="text-slate-600 hover:text-slate-300 transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/kedar-patil-650b7921b" target="_blank" rel="noopener noreferrer"
            className="text-slate-600 hover:text-slate-300 transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:kedarbpatil64@gmail.com"
            className="text-slate-600 hover:text-slate-300 transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
