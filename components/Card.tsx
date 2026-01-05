import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  highlight?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', highlight = false }) => {
  return (
    <div 
      className={`
        glass-card rounded-2xl p-6 md:p-8 transition-all duration-300
        ${highlight ? 'border-brand-green/30 shadow-[0_0_30px_rgba(46,204,113,0.1)]' : 'hover:border-white/20 hover:bg-white/5'}
        ${className}
      `}
    >
      {children}
    </div>
  );
};