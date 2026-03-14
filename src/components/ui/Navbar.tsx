import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-border-light h-[90px] flex items-center justify-between px-section">
      {/* Logo */}
      <div className="text-primary font-bold text-[20px] tracking-tight uppercase">
        JORGE OROPEZA
      </div>

      {/* Links */}
      <div className="flex gap-10">
        {['About', 'Experience', 'Projects'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[14px] font-bold text-text-primary hover:text-primary transition-colors duration-200 uppercase tracking-wide"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};
