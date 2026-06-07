import React from "react";

export default function Logo({ className = "", width = 40, height = 40, hideText = false }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="logoPrimaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" /> {/* Indigo-600 */}
            <stop offset="100%" stopColor="#2563EB" /> {/* Blue-600 */}
          </linearGradient>
          <linearGradient id="logoSecondaryGradient" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" /> {/* Light Blue */}
            <stop offset="100%" stopColor="#3B82F6" /> {/* Blue */}
          </linearGradient>
          <linearGradient id="logoAccentGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" /> {/* Violet */}
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>

        {/* Circular Network / Outer Ring - Represents "C" for Connect */}
        <path
          d="M 60 15 A 45 45 0 1 0 100 80"
          stroke="url(#logoSecondaryGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />

        {/* Inner Abstract "A" for Alumni - Ascending nodes */}
        <path
          d="M 35 80 L 60 30 L 85 80"
          stroke="url(#logoPrimaryGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* The Connection Bridge (A's crossbar) */}
        <path
          d="M 45 60 L 75 60"
          stroke="url(#logoAccentGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />

        {/* Human Connection Nodes */}
        <circle cx="60" cy="30" r="8" fill="#FFFFFF" stroke="url(#logoPrimaryGradient)" strokeWidth="4" />
        <circle cx="35" cy="80" r="8" fill="#FFFFFF" stroke="url(#logoPrimaryGradient)" strokeWidth="4" />
        <circle cx="85" cy="80" r="8" fill="#FFFFFF" stroke="url(#logoPrimaryGradient)" strokeWidth="4" />
        
        {/* Global Connection Node (End of C) */}
        <circle cx="100" cy="80" r="10" fill="url(#logoSecondaryGradient)" />
        <circle cx="100" cy="80" r="4" fill="#FFFFFF" />

        {/* Origin Node (Start of C) */}
        <circle cx="60" cy="15" r="6" fill="url(#logoSecondaryGradient)" />
      </svg>
      
      {!hideText && (
        <span className="font-bold text-xl tracking-tight text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
          Alumni<span className="text-primary font-black">Connect</span>
        </span>
      )}
    </div>
  );
}
