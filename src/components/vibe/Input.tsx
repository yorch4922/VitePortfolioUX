import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2">
      {label && <label className="text-small font-bold text-text-primary px-1">{label}</label>}
      <input
        className={`border border-border-light rounded-standard p-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 ${className}`}
        {...props}
      />
    </div>
  );
};
