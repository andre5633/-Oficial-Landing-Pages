import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  darker?: boolean;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id, darker = false }) => {
  return (
    <section 
      id={id} 
      className={`
        py-8 md:py-16 relative overflow-hidden
        ${darker ? 'bg-zinc-950/50' : 'bg-transparent'}
        ${className}
      `}
    >
      <div className="container mx-auto px-4 md:px-4 relative z-10 max-w-6xl">
        {children}
      </div>
    </section>
  );
};