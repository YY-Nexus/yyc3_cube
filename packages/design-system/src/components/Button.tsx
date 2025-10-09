import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Button.css';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'link';
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  shape?: 'default' | 'rounded' | 'pill' | 'square';
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  [key: string]: any;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'medium',
    shape = 'default',
    disabled = false,
    className = '',
    children,
    onClick,
    ...props
  }, ref) => {
    const classes = classNames(
      'yyc-button',
      `yyc-button-${variant}`,
      `yyc-button-${size}`,
      `yyc-button-${shape}`,
      {
        'yyc-button-disabled': disabled,
      },
      className
    );

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'accent', 'ghost', 'link']),
  size: PropTypes.oneOf(['small', 'medium', 'large', 'xlarge']),
  shape: PropTypes.oneOf(['default', 'rounded', 'pill', 'square']),
  disabled: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
  onClick: PropTypes.func,
};

export default Button;