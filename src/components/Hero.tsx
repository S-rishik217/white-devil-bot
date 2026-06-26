import { Shield, Cpu, Lock, Zap, Terminal, ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-green/5 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-radial from-cyber-green/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Status terminal header */}
        <div className="mb-8 inline-flex items-center gap-3 px-5 py-2.5 bg-cyber-darker/80 backdrop-blur-sm border border-cyber-green/30 rounded-lg">
          <Terminal className="w-4 h-4 text-cyber-green" />
          <span className="font-mono text-sm text-gray-400">
            <span className="text-cyber-green">$</span> white_devil --init
          </span>
          <span className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
        </div>

        {/* Main title with glitch effect on hover */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-6 tracking-tight">
          <span className="text-white">WHITE </span>
          <span className="text-cyber-green glow-text">DEVIL</span>
          <span className="text-white"> BOT</span>
        </h1>

        {/* Animated tagline */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyber-green/60" />
          <p className="text-xl sm:text-2xl text-gray-300 font-display tracking-wider">
            CYBERSECURITY INTELLIGENCE
          </p>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyber-green/60" />
        </div>

        {/* Terminal-style description */}
        <div className="max-w-2xl mx-auto mb-12 font-mono text-sm">
          <div className="cyber-card p-6 text-left">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyber-green/20">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-cyber-green/60" />
              <span className="ml-2 text-gray-500 text-xs">wd-security-module</span>
            </div>
            <div className="space-y-1 text-gray-400">
              <p><span className="text-cyber-green">{'>'}</span> Loading threat database... <span className="text-cyber-green">[OK]</span></p>
              <p><span className="text-cyber-green">{'>'}</span> Initializing AI cores... <span className="text-cyber-green">[OK]</span></p>
              <p><span className="text-cyber-green">{'>'}</span> Defense protocols ready.</p>
              <p className="text-gray-300 mt-3">
                <span className="text-cyber-blue">::</span> Personal cybersecurity mentor specialized in
                threat analysis, encryption, defense tactics, and security best practices.
              </p>
            </div>
          </div>
        </div>

        <a
          href="#chat"
          className="inline-flex items-center gap-3 cyber-button text-lg group relative overflow-hidden"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyber-green/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <Shield className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="font-mono">./init_chat</span>
          <Zap className="w-4 h-4" />
        </a>

        {/* Stats grid */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { icon: Shield, label: 'Threat Analysis', value: '24/7' },
            { icon: Lock, label: 'Defense Tactics', value: '500+' },
            { icon: Cpu, label: 'AI Powered', value: 'GPT' },
            { icon: Zap, label: 'Response Time', value: '<1s' },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="cyber-card p-5 hover:border-cyber-green/40 transition-all duration-300 group cursor-default"
            >
              <Icon className="w-5 h-5 text-cyber-green mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-cyber-green font-mono text-lg font-bold mb-1">{value}</div>
              <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cyber-green/40">
          <span className="text-xs font-mono">scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-black to-transparent" />
    </section>
  );
};

export default Hero;
