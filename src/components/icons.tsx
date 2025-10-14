import type { SVGProps } from "react";

const IconDefs = () => (
  <defs>
    <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 1 }} />
      <stop offset="100%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
    </linearGradient>
    <filter id="icon-shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="hsl(var(--accent))" floodOpacity="0.3"/>
    </filter>
  </defs>
);

export const DownloadIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <IconDefs />
    <g filter="url(#icon-shadow)">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="7 10 12 15 17 10" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="12" y1="15" x2="12" y2="3" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);

export const UploadIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <IconDefs />
    <g filter="url(#icon-shadow)">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="7 9 12 4 17 9" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="12" y1="4" x2="12" y2="16" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);

export const PingIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <IconDefs />
    <g filter="url(#icon-shadow)">
      <path d="M20.34 4.66a9.5 9.5 0 1 0-12.68 12.68" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 3v1m0 16v1m8.34-11.34l-.7.7m-11.28 9.88l-.7.7m0-11.28l.7.7m9.88 11.28l.7.7M4 12H3m17 0h-1" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);

export const JitterIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <IconDefs />
    <g filter="url(#icon-shadow)">
      <path d="M3 12h2l3-9 4 18 4-9h5" stroke="url(#icon-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
);
