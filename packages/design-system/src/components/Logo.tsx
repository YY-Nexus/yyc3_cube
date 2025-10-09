import React from 'react';
import PropTypes from 'prop-types';
import './Logo.css';

interface LogoProps {
  variant?: 'icon' | 'short' | 'short-en' | 'full';
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  color?: 'primary' | 'secondary' | 'accent' | 'white' | 'black';
  withTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'medium',
  color = 'primary',
  withTagline = false,
  className = '',
  ...props
}) => {
  const getLogoContent = () => {
    switch (variant) {
      case 'icon':
        return (
          <div className={`yyc-logo-icon yyc-logo-${size} yyc-logo-${color} ${className}`} {...props}>
            <span className="yyc-logo-cube">YYC</span>
            <span className="yyc-logo-superscript">³</span>
          </div>
        );
      case 'short':
        return (
          <div className={`yyc-logo-short yyc-logo-${size} yyc-logo-${color} ${className}`} {...props}>
            <span className="yyc-logo-text">言语云</span>
            <span className="yyc-logo-superscript">³</span>
          </div>
        );
      case 'short-en':
        return (
          <div className={`yyc-logo-short-en yyc-logo-${size} yyc-logo-${color} ${className}`} {...props}>
            <span className="yyc-logo-text">YYCloud</span>
            <span className="yyc-logo-superscript">³</span>
          </div>
        );
      case 'full':
      default:
        return (
          <div className={`yyc-logo-full yyc-logo-${size} yyc-logo-${color} ${className}`} {...props}>
            <div className="yyc-logo-main">
              <span className="yyc-logo-text">言语云立方</span>
              <span className="yyc-logo-superscript">³</span>
            </div>
            {withTagline && (
              <div className="yyc-logo-tagline">
                万象归元于云枢丨深栈智启新纪元
              </div>
            )}
          </div>
        );
    }
  };

  return getLogoContent();
};

Logo.propTypes = {
  variant: PropTypes.oneOf(['icon', 'short', 'short-en', 'full']),
  size: PropTypes.oneOf(['small', 'medium', 'large', 'xlarge']),
  color: PropTypes.oneOf(['primary', 'secondary', 'accent', 'white', 'black']),
  withTagline: PropTypes.bool,
  className: PropTypes.string,
};

export default Logo;