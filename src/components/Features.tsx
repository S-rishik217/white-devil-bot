import { Shield, Lock, Eye, AlertTriangle, BookOpen, Bug, Terminal, Cpu } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Threat Education',
    description: 'Malware, phishing, social engineering, and attack vectors.',
    command: 'analyze --threats',
  },
  {
    icon: Lock,
    title: 'Defense Strategies',
    description: 'Firewalls, encryption, authentication, and hardening.',
    command: 'deploy --defenses',
  },
  {
    icon: Eye,
    title: 'Privacy Awareness',
    description: 'Digital footprint, tracking, and data protection.',
    command: 'scan --privacy',
  },
  {
    icon: AlertTriangle,
    title: 'Incident Response',
    description: 'Detection, containment, and recovery procedures.',
    command: 'respond --incident',
  },
  {
    icon: BookOpen,
    title: 'Security Concepts',
    description: 'CIA triad, zero trust, risk management frameworks.',
    command: 'learn --fundamentals',
  },
  {
    icon: Bug,
    title: 'Vulnerability Analysis',
    description: 'CVEs, exploits, and secure coding practices.',
    command: 'audit --vulns',
  },
];

const Features = () => {
  return (
    <section id="features" className="relative py-24 bg-cyber-darker overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 hex-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark/50 via-transparent to-cyber-dark/50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded text-xs font-mono text-cyber-blue">
            <Cpu className="w-3.5 h-3.5" />
            MODULES
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Educational Modules</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-mono text-sm">
            <span className="text-cyber-green">{'>'}</span> Loading cybersecurity curriculum...
            <span className="text-cyber-green"> [OK]</span>
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, description, command }, i) => (
            <div
              key={title}
              className="group cyber-card p-5 hover:border-cyber-green/40 transition-all duration-300 cursor-default bg-cyber-dark/50"
            >
              {/* Card header with terminal styling */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-cyber-green/5 border border-cyber-green/20 flex items-center justify-center group-hover:border-cyber-green/40 transition-colors">
                  <Icon className="w-5 h-5 text-cyber-green group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-mono text-gray-600">
                    module_{String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-display font-semibold text-white group-hover:text-cyber-green transition-colors">
                    {title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {description}
              </p>

              {/* Command */}
              <div className="flex items-center gap-2 px-3 py-2 bg-cyber-darker rounded border border-cyber-green/10 group-hover:border-cyber-green/20 transition-colors">
                <Terminal className="w-3 h-3 text-cyber-green/50" />
                <code className="text-xs font-mono text-gray-500 group-hover:text-cyber-green transition-colors">
                  $ {command}
                </code>
              </div>
            </div>
          ))}
        </div>

        {/* Status bar */}
        <div className="mt-12 flex items-center justify-center gap-8 text-xs font-mono text-gray-600">
          <span>
            <span className="text-cyber-green">modules:</span> 6
          </span>
          <span>
            <span className="text-cyber-green">status:</span>{' '}
            <span className="text-cyber-blue">active</span>
          </span>
          <span>
            <span className="text-cyber-green">version:</span> 1.0.0
          </span>
        </div>
      </div>
    </section>
  );
};

export default Features;
