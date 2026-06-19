import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest text-on-surface-variant text-xs w-full py-12 border-t border-outline-variant/20 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <Link to="/" className="text-xl font-semibold text-primary hover:text-secondary transition-colors">
          ISAAC KIM
        </Link>
        <p className="text-on-surface-variant">© 2024 Isaac Kim Portfolio. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="https://github.com/isaac-kim-ai" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors">LinkedIn</a>
          <a href="https://isaac-ai.dev" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors">Blog</a>
        </div>
      </div>
    </footer>
  )
}
