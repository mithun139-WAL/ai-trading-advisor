
import React from 'react';

type BadgeColor = 'success' | 'danger' | 'warning' | 'primary';

interface BadgeProps {
  children: React.ReactNode;
  color: BadgeColor;
}

const colorClasses: Record<BadgeColor, string> = {
  success: 'bg-green-500/20 text-green-400',
  danger: 'bg-red-500/20 text-red-400',
  warning: 'bg-yellow-500/20 text-yellow-400',
  primary: 'bg-blue-500/20 text-blue-400',
};

export const Badge: React.FC<BadgeProps> = ({ children, color }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses[color]}`}
    >
      {children}
    </span>
  );
};
