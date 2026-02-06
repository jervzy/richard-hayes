
import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-full h-full", color = "currentColor" }) => {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Border Circle */}
      <circle cx="100" cy="100" r="95" stroke={color} strokeWidth="1.5" opacity="0.4" />
      
      {/* Decorative Inner Arcs */}
      <path d="M 35 100 A 65 65 0 0 1 165 100" stroke={color} strokeWidth="1" opacity="0.3" />
      <path d="M 35 100 A 65 65 0 0 0 165 100" stroke={color} strokeWidth="1" opacity="0.3" />

      {/* Circular Text Paths */}
      <defs>
        <path id="topTextPath" d="M 40,100 A 60,60 0 1,1 160,100" />
        <path id="bottomTextPath" d="M 40,100 A 60,60 0 1,0 160,100" />
      </defs>

      <text fill={color} fontSize="14" fontWeight="600" letterSpacing="0.2em" className="uppercase">
        <textPath href="#topTextPath" startOffset="50%" textAnchor="middle">
          Richard Hayes
        </textPath>
      </text>

      <text fill={color} fontSize="11" fontWeight="500" letterSpacing="0.15em" className="uppercase">
        {/* Fix: 'side' is a valid SVG 2 attribute for textPath but may be missing from standard React SVGProps type definitions */}
        {/* @ts-ignore */}
        <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle" side="right">
          Painting & Decorating
        </textPath>
      </text>

      {/* Central RH Mark */}
      <g transform="translate(100, 95)">
        <text 
          x="0" 
          y="0" 
          fill={color} 
          fontSize="48" 
          fontWeight="900" 
          textAnchor="middle" 
          className="select-none"
          style={{ fontFamily: 'serif' }}
        >
          RH
        </text>
        
        {/* Paintbrush Motif Handle */}
        <path 
          d="M -25 5 L 25 5 Q 25 15 0 45 Q -25 15 -25 5 Z" 
          fill={color} 
          opacity="0.15"
        />
        <path 
          d="M -2 15 L 2 15 L 2 40 Q 0 45 -2 40 Z" 
          fill={color}
        />
        <circle cx="0" cy="45" r="3" fill={color} />
      </g>
    </svg>
  );
};

export default Logo;
