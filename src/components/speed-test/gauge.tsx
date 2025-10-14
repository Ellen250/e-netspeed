"use client";

import { useEffect, useState } from 'react';

interface GaugeProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label: string;
  unit: string;
}

export function Gauge({ value, size = 180, strokeWidth = 12, label, unit }: GaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const animation = requestAnimationFrame(() => {
      setAnimatedValue(value);
    });
    return () => cancelAnimationFrame(animation);
  }, [value]);
  
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  
  const arcPercentage = Math.min(Math.max(animatedValue / 150, 0), 1); // Cap at 150 Mbps for visual representation
  const strokeDashoffset = circumference * (1 - arcPercentage);

  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth}
          strokeOpacity={0.3}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="transparent"
          stroke="url(#gauge-gradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
          style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="font-headline text-4xl font-bold text-foreground">
          {value.toFixed(1)}
        </span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}
