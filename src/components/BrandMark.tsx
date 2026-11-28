import React from 'react';

interface BrandMarkProps {
  theme?: 'auto' | 'dark' | 'light';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ theme = 'auto', className = '' }) => {
  const baseClass = `h-10 sm:h-11 w-auto object-contain select-none shrink-0 ${className}`;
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
