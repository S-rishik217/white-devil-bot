import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Terminal } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

const ChatInput = ({ onSend, isLoading, disabled }: ChatInputProps) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  const handleSubmit = () => {
    if (input.trim() && !isLoading && !disabled) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="relative">
      {/* Terminal prompt indicator */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
        <Terminal className="w-4 h-4 text-cyber-green/50" />
        <span className="text-cyber-green font-mono">$</span>
      </div>

      <div className="flex items-end gap-3 bg-cyber-dark border border-cyber-green/30 rounded-lg pl-16 pr-3 py-3 transition-all duration-300 focus-within:border-cyber-green/50 focus-within:ring-1 focus-within:ring-cyber-green/10">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="enter command..."
          disabled={isLoading || disabled}
          rows={1}
          className="flex-1 bg-transparent border-none outline-none resize-none text-gray-200 placeholder-gray-600 text-sm font-mono disabled:opacity-50"
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isLoading || disabled}
          className="flex-shrink-0 w-10 h-10 rounded bg-cyber-green/10 border border-cyber-green/30 flex items-center justify-center hover:bg-cyber-green hover:text-cyber-black hover:border-cyber-green transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed group"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-cyber-green" />
          ) : (
            <Send className="w-5 h-5 text-cyber-green group-hover:text-cyber-black transition-colors" />
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
