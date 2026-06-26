import { useRef, useEffect } from 'react';
import { Trash2, AlertTriangle, Shield, Terminal } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';

const suggestedQuestions = [
  "What is a phishing attack?",
  "How does encryption work?",
  "What is the CIA triad?",
  "How can I protect my passwords?",
];

const Chat = () => {
  const { messages, isLoading, error, sendMessage, clearChat } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSuggested = (question: string) => {
    sendMessage(question);
  };

  return (
    <section id="chat" className="py-24 min-h-screen bg-cyber-dark relative">
      {/* Hex pattern background */}
      <div className="absolute inset-0 hex-pattern opacity-30" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-cyber-green/10 border border-cyber-green/30 rounded text-xs font-mono text-cyber-green">
            <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
            SECURE CONNECTION
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Secure Chat Interface</span>
          </h2>
          <p className="text-gray-500 font-mono text-sm">
            {'>'} Initialize encrypted chat session...
          </p>
        </div>

        {/* Terminal-style window */}
        <div className="cyber-card overflow-hidden shadow-2xl shadow-cyber-green/5">
          {/* Terminal header */}
          <div className="flex items-center justify-between px-4 py-3 bg-cyber-darker border-b border-cyber-green/20">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-cyber-green/70 hover:bg-cyber-green transition-colors cursor-pointer" />
              </div>
              <div className="flex items-center gap-2 pl-2 text-gray-400 text-sm font-mono">
                <Terminal className="w-4 h-4 text-cyber-green" />
                <span>wd-chat-session</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-cyber-green text-xs font-mono">
                <Shield className="w-3.5 h-3.5" />
                <span>E2E</span>
              </div>
              <button
                onClick={clearChat}
                disabled={messages.length === 0}
                className="flex items-center gap-1.5 text-gray-500 hover:text-red-400 transition-colors text-xs font-mono disabled:opacity-30 px-2 py-1 rounded hover:bg-red-500/10"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>clear</span>
              </button>
            </div>
          </div>

          {/* Connection metadata bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-cyber-dark/50 border-b border-cyber-green/10 text-xs font-mono text-gray-600">
            <div className="flex items-center gap-4">
              <span>
                <span className="text-gray-500">session:</span>{' '}
                <span className="text-cyber-green">active</span>
              </span>
              <span>
                <span className="text-gray-500">protocol:</span>{' '}
                <span className="text-cyber-blue">TLS-1.3</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
              <span className="text-cyber-green">connected</span>
            </div>
          </div>

          {/* Messages area */}
          <div className="relative h-[450px] scan-line">
            <div
              ref={scrollRef}
              className="custom-scrollbar h-full overflow-y-auto p-4 space-y-4 bg-cyber-dark/30"
            >
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-cyber-green/5 border border-cyber-green/20 flex items-center justify-center">
                    <Shield className="w-10 h-10 text-cyber-green" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyber-green/20 border border-cyber-green/40 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
                  </div>
                </div>

                <h3 className="text-xl font-display font-semibold mb-3 text-white">
                  Ready to learn cybersecurity?
                </h3>

                <div className="font-mono text-xs text-gray-600 mb-6 max-w-md leading-relaxed">
                  <p className="mb-2">
                    <span className="text-cyber-green">{'>'}</span> Loading threat databases...
                    <span className="text-cyber-green"> [OK]</span>
                  </p>
                  <p>
                    <span className="text-cyber-green">{'>'}</span> Awaiting secure input...
                    <span className="terminal-cursor ml-0.5 text-cyber-green">_</span>
                  </p>
                </div>

                <p className="text-gray-500 mb-6 text-sm">
                  Ask about threats, defenses, encryption, or security best practices.
                </p>

                <div className="flex flex-wrap gap-2 justify-center max-w-lg">
                  {suggestedQuestions.map(q => (
                    <button
                      key={q}
                      onClick={() => handleSuggested(q)}
                      className="px-4 py-2 text-sm bg-cyber-dark/80 border border-cyber-green/30 rounded-lg text-gray-400 hover:text-cyber-green hover:border-cyber-green hover:bg-cyber-green/5 transition-all font-mono group"
                    >
                      <span className="text-cyber-green/50 mr-1 group-hover:text-cyber-green">$</span>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, i) => (
                  <div key={msg.id} className="space-y-1">
                    {/* Timestamp for grouping */}
                    {i === 0 && (
                      <div className="text-xs text-gray-600 font-mono mb-3 text-center">
                        --- Session started ---
                      </div>
                    )}
                    <ChatMessage message={msg} />
                  </div>
                ))}
                {isLoading && <TypingIndicator />}
              </>
            )}
            </div>
          </div>

          {/* Error display */}
          {error && (
            <div className="px-4 py-3 bg-red-500/10 border-t border-red-500/30 flex items-center gap-2 text-red-400 text-sm font-mono">
              <AlertTriangle className="w-4 h-4" />
              <span>
                <span className="text-red-500">[ERROR]</span> {error}
              </span>
            </div>
          )}

          {/* Input area */}
          <div className="p-4 border-t border-cyber-green/20 bg-cyber-darker">
            <ChatInput onSend={sendMessage} isLoading={isLoading} />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyber-darker/50 border border-cyber-orange/20 rounded-lg text-gray-500 text-sm">
            <AlertTriangle className="w-4 h-4 text-cyber-orange" />
            <span className="font-mono text-xs">
              Educational purposes only. No assistance with illegal activities.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chat;