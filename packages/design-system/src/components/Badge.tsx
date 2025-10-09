import React from 'react';
import { css } from '@emotion/react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

// Base styles for the Badge
const badgeBase = css`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
`;

// Variant-specific styles
const variantStyles = {
  default: css`
    background-color: #f3f4f6;
    color: #1f2937;
  `,
  success: css`
    background-color: #d1fae5;
    color: #065f46;
  `,
  warning: css`
    background-color: #fef3c7;
    color: #92400e;
  `,
  error: css`
    background-color: #fee2e2;
    color: #991b1b;
  `,
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default'
}) => {
  const badgeStyles = [
    badgeBase,
    variantStyles[variant]
  ];

  return (
    <span css={badgeStyles}>
      {children}
    </span>
  );
};