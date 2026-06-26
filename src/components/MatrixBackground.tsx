import { useEffect, useRef } from 'react';

const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Cybersecurity-themed character sets
    const hexChars = '0123456789ABCDEF';
    const binaryChars = '01';
    const codeChars = '{}<>()[];:=/\\|@#$%&*+-_';
    const networkChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-:';

    // Mix for different columns
    const allChars = hexChars + binaryChars + codeChars + networkChars;

    const fontSize = 13;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];
    const speeds: number[] = [];
    const charSets: string[] = [];
    const brightness: number[] = [];

    // Initialize columns with varying properties
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
      speeds[i] = 0.3 + Math.random() * 0.7;

      // Different column types for variety
      const type = Math.random();
      if (type < 0.2) {
        charSets[i] = binaryChars; // Binary streams
      } else if (type < 0.4) {
        charSets[i] = hexChars; // Hex streams
      } else if (type < 0.6) {
        charSets[i] = networkChars; // Network/address streams
      } else {
        charSets[i] = allChars; // Mixed
      }

      brightness[i] = 0.1 + Math.random() * 0.4;
    }

    // Glitch effect tracking
    let glitchTimer = 0;
    let glitchActive = false;
    let glitchX = 0;
    let glitchWidth = 0;

    const draw = () => {
      // Dark fade for trail effect
      ctx.fillStyle = 'rgba(5, 5, 15, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      glitchTimer++;

      // Random glitch effect
      if (glitchTimer % 150 === 0) {
        glitchActive = true;
        glitchX = Math.random() * canvas.width * 0.8;
        glitchWidth = 50 + Math.random() * 200;
        setTimeout(() => { glitchActive = false; }, 50 + Math.random() * 100);
      }

      // Draw each column
      for (let i = 0; i < drops.length; i++) {
        const charSet = charSets[i];
        const char = charSet[Math.floor(Math.random() * charSet.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Varying green shades for depth
        const baseColor = brightness[i];

        // Leading character is brighter
        if (Math.random() > 0.95) {
          ctx.fillStyle = `rgba(0, 255, 136, ${baseColor + 0.5})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#00ff88';
        } else {
          ctx.fillStyle = `rgba(0, ${180 + Math.random() * 75}, ${100 + Math.random() * 36}, ${baseColor})`;
          ctx.shadowBlur = 0;
        }

        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillText(char, x, y);

        // Occasional IP addresses and hex codes
        if (Math.random() > 0.998 && drops[i] > 0) {
          ctx.fillStyle = `rgba(0, 212, 255, ${baseColor + 0.3})`;
          const ipTypes = ['192.168.', '10.0.', '172.16.', '0x', 'PORT:', 'SSH:', 'TLS:'];
          ctx.fillText(ipTypes[Math.floor(Math.random() * ipTypes.length)], x, y + fontSize);
        }

        // Reset drop
        if (y > canvas.height && Math.random() > 0.98) {
          drops[i] = 0;
          speeds[i] = 0.3 + Math.random() * 0.7;
          brightness[i] = 0.1 + Math.random() * 0.4;
        }

        drops[i] += speeds[i];
      }

      // Apply glitch distortion
      if (glitchActive) {
        const sliceHeight = 2 + Math.random() * 5;
        const sliceY = Math.random() * canvas.height;
        const offset = (Math.random() - 0.5) * 10;

        ctx.drawImage(
          canvas,
          glitchX, sliceY, glitchWidth, sliceHeight,
          glitchX + offset, sliceY, glitchWidth, sliceHeight
        );
      }

      // Scanline effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.02)';
      for (let y = 0; y < canvas.height; y += 3) {
        ctx.fillRect(0, y, canvas.width, 1);
      }
    };

    const interval = setInterval(draw, 40);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <>
      {/* Gradient overlay for depth */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-black/60" />

      {/* Vignette effect */}
      <div className="fixed inset-0 z-0 pointer-events-none"
           style={{
             background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)'
           }}
      />

      {/* Main canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none"
      />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,136,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,136,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Scan line overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.015] animate-pulse"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,136,0.03) 2px, rgba(0,255,136,0.03) 4px)'
        }}
      />
    </>
  );
};

export default MatrixBackground;
