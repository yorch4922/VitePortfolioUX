import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'px-8 py-3 rounded-standard font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 uppercase tracking-wide text-[14px]';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-brand-orange/90 active:opacity-90',
    secondary: 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-white active:opacity-90',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
