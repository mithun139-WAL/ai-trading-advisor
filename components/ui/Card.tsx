
import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-surface rounded-lg shadow-lg overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
};
