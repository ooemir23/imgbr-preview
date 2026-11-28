import React from 'react';

interface TelegramIconProps {
  className?: string;
}

export const TelegramIcon: React.FC<TelegramIconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.642 6.82-1.56 7.352c-.117.52-.426.647-.863.403l-2.385-1.758-1.15 1.107c-.127.127-.234.234-.48.234l.172-2.432 4.426-4.001c.192-.171-.042-.266-.299-.095l-5.47 3.445-2.356-.736c-.512-.16-.522-.512.107-.758l9.21-3.549c.426-.154.799.103.658.788z" />
  </svg>
);
