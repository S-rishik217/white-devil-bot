import { Shield, Menu, X, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '#about', label: 'About', command: 'whoami' },
  { href: '#features', label: 'Features', command: 'ls modules' },
  { href: '#chat', label: 'Chat', command: './chat' },
  { href: '#contact', label: 'Contact', command: 'ping' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-cyber-black/95 backdrop-blur-xl border-b border-cyber-green/20'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-cyber-green" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-cyber-green rounded-full animate-pulse" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider">
              <span className="text-white">WHITE</span>{' '}
              <span className="text-cyber-green">DEVIL</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-cyber-green transition-colors duration-300 font-mono text-sm"
              >
                <span className="text-cyber-green/30 group-hover:text-cyber-green">$</span>
                {link.label}
              </a>
            ))}
          </div>

          {/* Status indicator */}
          <div className="hidden lg:flex items-center gap-3 px-3 py-1.5 bg-cyber-darker rounded border border-cyber-green/20">
            <div className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
            <span className="font-mono text-xs text-gray-500">
              session: <span className="text-cyber-green">active</span>
            </span>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-cyber-green transition-colors border border-cyber-green/20 rounded-lg hover:border-cyber-green/40"
          >
            <Terminal className="w-5 h-5" />
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-cyber-green/20">
            <div className="bg-cyber-darker rounded-lg border border-cyber-green/20 overflow-hidden">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-4 py-3 text-gray-400 hover:text-cyber-green hover:bg-cyber-dark/50 transition-colors font-mono text-sm border-b border-cyber-green/10 last:border-0"
                >
                  <span>
                    <span className="text-cyber-green/50 mr-2">{String(i + 1).padStart(2, '0')}</span>
                    {link.label}
                  </span>
                  <span className="text-gray-600 text-xs">{link.command}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
