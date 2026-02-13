import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  const hoverStyles = hover ? 'hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-0.5' : '';

  return (
    <div
      className={`bg-[#252525] rounded-xl p-6 shadow-lg transition-all duration-200 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
