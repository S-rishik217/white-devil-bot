import { Shield, Github, Twitter, Terminal, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-cyber-darker border-t border-cyber-green/20 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 hex-pattern opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Main content */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <Shield className="w-7 h-7 text-cyber-green" />
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
              </div>
              <span className="font-display font-bold text-lg">
                <span className="text-white">WHITE</span>{' '}
                <span className="text-cyber-green">DEVIL</span>
              </span>
            </div>
            <div className="font-mono text-xs text-gray-600 space-y-1">
              <p><span className="text-cyber-green">{'>'}</span> AI-powered cybersecurity education</p>
              <p><span className="text-cyber-green">{'>'}</span> Threats, defenses, best practices</p>
              <p><span className="text-cyber-green">{'>'}</span> For educational purposes only</p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono text-sm">
              <Terminal className="w-4 h-4" />
              <span>--modules</span>
            </div>
            <ul className="space-y-2 text-sm font-mono">
              {['Network Security', 'Cryptography', 'Threat Intelligence', 'Secure Coding'].map((item, i) => (
                <li key={item}>
                  <span className="text-gray-600">[{String(i + 1).padStart(2, '0')}]</span>{' '}
                  <span className="text-gray-500 hover:text-cyber-green transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-cyber-blue font-mono text-sm">
              <Mail className="w-4 h-4" />
              <span>--contact</span>
            </div>
            <ul className="space-y-2 text-sm font-mono text-gray-500">
              <li className="hover:text-cyber-green transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-cyber-green transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-cyber-green transition-colors cursor-pointer">Documentation</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-cyber-green/10" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social links */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2 px-3 py-1.5 bg-cyber-dark border border-cyber-green/20 rounded text-gray-500 hover:text-cyber-green hover:border-cyber-green/40 transition-colors">
              <Github className="w-4 h-4" />
              <span className="font-mono text-xs">github</span>
            </a>
            <a href="#" className="flex items-center gap-2 px-3 py-1.5 bg-cyber-dark border border-cyber-green/20 rounded text-gray-500 hover:text-cyber-green hover:border-cyber-green/40 transition-colors">
              <Twitter className="w-4 h-4" />
              <span className="font-mono text-xs">twitter</span>
            </a>
          </div>

          {/* Disclaimer */}
          <p className="font-mono text-xs text-gray-600 text-center">
            <span className="text-cyber-orange">!</span> Educational use only. No illegal activity assistance.
          </p>

          {/* Copyright */}
          <p className="font-mono text-xs text-gray-600">
            <span className="text-gray-700">version:</span> 1.0.0{' '}
            <span className="text-gray-700">date:</span> {new Date().getFullYear()}
          </p>
        </div>

        {/* Terminal status line */}
        <div className="mt-8 flex items-center justify-center gap-6 font-mono text-xs text-gray-600">
          <span>
            <span className="text-cyber-green">status:</span>{' '}
            <span className="text-cyber-blue">operational</span>
          </span>
          <span>
            <span className="text-cyber-green">protocol:</span> TLS-1.3
          </span>
          <span>
            <span className="text-cyber-green">uptime:</span> 99.9%
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
