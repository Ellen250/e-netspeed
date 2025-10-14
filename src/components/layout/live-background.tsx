"use client";

import { useState, useEffect } from 'react';

interface Particle {
  id: number;
  style: React.CSSProperties;
}

export function LiveBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      const numParticles = 50; 
      for (let i = 0; i < numParticles; i++) {
        const size = Math.random() * 5 + 1; // 1px to 6px
        const left = Math.random() * 100; // 0% to 100%
        const animationDuration = Math.random() * 20 + 10; // 10s to 30s
        const animationDelay = Math.random() * -30; // Start at different times

        newParticles.push({
          id: i,
          style: {
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            animationDuration: `${animationDuration}s`,
            animationDelay: `${animationDelay}s`,
            opacity: Math.random() * 0.7,
          },
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-background overflow-hidden">
      {particles.map(p => (
        <div key={p.id} className="particle" style={p.style} />
      ))}
    </div>
  );
}
