import React from 'react';

interface BrandMarkProps {
  theme?: 'auto' | 'dark' | 'light';
  variant?: 'header' | 'footer';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  theme = 'auto',
  variant = 'header',
  className = '',
}) => {
  const sizeClass =
    variant === 'footer' ? 'w-[150px] h-auto' : 'w-[118px] sm:w-[140px] h-auto';
  const baseClass = `${sizeClass} block object-contain select-none shrink-0 ${className}`;
  const blueLogo = `${import.meta.env.BASE_URL}images/logo-blue.svg`;
  const whiteLogo = `${import.meta.env.BASE_URL}images/logo-white.svg`;

  if (theme === 'light') {
    return <img src={whiteLogo} alt="ImmiGreatBritain" className={baseClass} />;
  }

  if (theme === 'dark') {
    return <img src={blueLogo} alt="ImmiGreatBritain" className={baseClass} />;
  }

  return (
    <>
      <img src={blueLogo} alt="ImmiGreatBritain" className={`${baseClass} dark:hidden`} />
      <img src={whiteLogo} alt="ImmiGreatBritain" className={`${baseClass} hidden dark:block`} />
    </>
  );
};
