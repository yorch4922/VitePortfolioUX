import React from 'react';

interface SkillBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ children, className = '' }) => {
  return (
    <span className={`inline-flex items-center px-4 py-1.5 rounded-full bg-background-light text-text-secondary text-[12px] font-medium tracking-tight ${className}`}>
      {children}
    </span>
  );
};
