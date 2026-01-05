import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  subtext?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, className = '', subtext, fullWidth = false, ...props }) => {
  return (
    <div className={`flex flex-col items-center group ${fullWidth ? 'w-full' : ''}`}>
      <button
        className={`
          relative overflow-hidden bg-brand-green text-black font-bold py-4 px-8 rounded-full 
          text-lg tracking-wide transition-all duration-300 transform hover:scale-105 hover:-translate-y-1
          animate-pulse-glow shadow-[0_0_20px_rgba(46,204,113,0.3)] hover:shadow-[0_0_40px_rgba(46,204,113,0.6)]
          flex items-center justify-center gap-2
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
        
        {/* Shine effect overlay */}
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/25 to-transparent z-0" />
      </button>
      {subtext && (
        <span className="text-zinc-500 text-xs mt-3 tracking-wider uppercase font-medium">
          {subtext}
        </span>
      )}
    </div>
  );
};