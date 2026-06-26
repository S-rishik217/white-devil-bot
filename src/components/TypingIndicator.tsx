const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-3 px-2 py-4">
      {/* Bot avatar */}
      <div className="w-9 h-9 rounded-lg bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center flex-shrink-0">
        <span className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse" />
      </div>

      {/* Terminal-style processing indicator */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="text-cyber-blue text-xs font-mono">white-devil</span>
        </div>
        <div className="flex items-center gap-2 text-cyber-green/70 font-mono text-sm">
          <span className="text-gray-500">{'>'}</span>
          <span className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
          <span className="text-xs">processing query_</span>
          <span className="terminal-cursor text-cyber-green">_</span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
