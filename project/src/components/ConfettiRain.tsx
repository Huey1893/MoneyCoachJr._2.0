import React, { useEffect, useState } from 'react';

interface ConfettiRainProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function ConfettiRain({ isActive, onComplete }: ConfettiRainProps) {
  const [confettiPieces, setConfettiPieces] = useState<Array<{
    id: number;
    left: number;
    delay: number;
    duration: number;
    emoji: string;
    size: number;
  }>>([]);

  useEffect(() => {
    if (isActive) {
      // Create confetti pieces
      const pieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
        emoji: ['🎉', '🎊', '⭐', '🌟', '💫', '✨', '🎈', '🏆', '💰', '🎯'][Math.floor(Math.random() * 10)],
        size: 20 + Math.random() * 20
      }));
      
      setConfettiPieces(pieces);
      
      // Auto-complete after animation
      const timer = setTimeout(() => {
        onComplete();
        setConfettiPieces([]);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-bounce"
          style={{
            left: `${piece.left}%`,
            top: '-50px',
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            animationIterationCount: 'infinite',
            fontSize: `${piece.size}px`,
            transform: 'translateY(100vh) rotate(360deg)',
            animation: `confetti-fall ${piece.duration}s ${piece.delay}s ease-in-out infinite`
          }}
        >
          {piece.emoji}
        </div>
      ))}
      
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}