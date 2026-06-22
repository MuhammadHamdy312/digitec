import React from 'react';
import logoImg from '../assets/images/digitec_logo_1782131754410.jpg';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  showText?: boolean;
  className?: string;
  variant?: 'light' | 'dark' | 'footer';
}

export default function Logo({
  size = 'md',
  showText = true, // Ignored since the picture includes the text naturally, but left for signature compatibility
  className = '',
  variant = 'light',
}: LogoProps) {
  // Height sizing mapping to align with standard layouts perfectly
  const heightClasses = {
    sm: 'h-8 md:h-10',
    md: 'h-12 md:h-14',
    lg: 'h-16 md:h-20',
    xl: 'h-24 md:h-28',
    custom: '',
  };

  const selectedHeight = heightClasses[size];

  return (
    <div className={`flex items-center select-none ${className}`}>
      {/* 
        Exact High-Fidelity Company Logo Asset (Image File / Pic).
        Uses 'mix-blend-multiply' or 'mix-blend-darken' to seamlessly blend the white background crop 
        of the JPG into any theme backgrounds (header, footer, etc.) without hard outlines.
      */}
      <img
        src={logoImg}
        alt="Digitec Distribution Logo"
        className={`${selectedHeight} w-auto object-contain mix-blend-multiply transition-all duration-200`}
        referrerPolicy="no-referrer"
        id="digitec-official-logo"
      />
    </div>
  );
}


