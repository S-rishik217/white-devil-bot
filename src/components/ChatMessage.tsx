import { useState } from 'react';
import { User, Copy, Check, AlertCircle, Shield } from 'lucide-react';
import { Message } from '../types/chat';
import { formatTime, copyToClipboard, cn } from '../utils/helpers';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(message.content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isUser = message.role === 'user';
  const isWarning = message.content.startsWith('I cannot assist');

  return (
    <div className={cn(
      'group flex gap-3 transition-all duration-300',
      isUser ? 'flex-row-reverse' : 'flex-row'
    )}>
      {/* Avatar */}
      <div className={cn(
        'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border',
        isUser
          ? 'bg-cyber-green/10 border-cyber-green/30'
          : 'bg-cyber-blue/10 border-cyber-blue/30'
      )}>
        {isUser ? (
          <User className="w-4 h-4 text-cyber-green" />
        ) : (
          <Shield className="w-4 h-4 text-cyber-blue" />
        )}
      </div>

      {/* Message content */}
      <div className={cn(
        'flex-1 min-w-0 max-w-[85%]',
        isUser ? 'text-right' : 'text-left'
      )}>
        {/* Header */}
        <div className={cn(
          'flex items-center gap-2 mb-1.5 font-mono text-xs',
          isUser ? 'flex-row-reverse' : 'flex-row'
        )}>
          <span className={cn(
            'font-semibold',
            isUser ? 'text-cyber-green' : 'text-cyber-blue'
          )}>
            {isUser ? 'user@terminal' : 'white-devil'}
          </span>
          <span className="text-gray-600">
            {formatTime(message.timestamp)}
          </span>
        </div>

        {/* Message bubble */}
        <div className={cn(
          'rounded-lg p-3 text-sm leading-relaxed whitespace-pre-wrap break-words inline-block text-left',
          isUser
            ? 'bg-cyber-green/10 border border-cyber-green/20'
            : 'bg-cyber-darker border border-cyber-green/10',
          isWarning && 'border-cyber-orange/30 bg-cyber-orange/5'
        )}>
          {isWarning ? (
            <div className="flex items-start gap-2 text-cyber-orange">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="font-mono">{message.content}</span>
            </div>
          ) : (
            <span className={cn(
              'font-mono text-gray-300',
              isUser && 'text-gray-200'
            )}>
              <span className="text-gray-500 select-none">
                {isUser ? '$ ' : '> '}
              </span>
              {message.content}
            </span>
          )}
        </div>

        {/* Copy button */}
        {!isUser && (
          <button
            onClick={handleCopy}
            className={cn(
              'mt-2 flex items-center gap-1.5 text-gray-600 hover:text-cyber-green transition-colors text-xs font-mono opacity-0 group-hover:opacity-100',
              isUser ? 'ml-auto' : ''
            )}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-cyber-green" />
                <span className="text-cyber-green">copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>copy</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
