import React from 'react';
import classNames from 'classnames';
import './Card.css';

interface CardProps {
  variant?: 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'small' | 'medium' | 'large';
  rounded?: 'none' | 'small' | 'medium' | 'large';
  shadow?: 'none' | 'small' | 'medium' | 'large';
  className?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

interface CardHeaderProps {
  className?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

interface CardBodyProps {
  className?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

interface CardFooterProps {
  className?: string;
  children?: React.ReactNode;
  [key: string]: any;
}

const Card: React.FC<CardProps> & {
  Header: React.FC<CardHeaderProps>;
  Body: React.FC<CardBodyProps>;
  Footer: React.FC<CardFooterProps>;
} = ({
  variant = 'elevated',
  padding = 'medium',
  rounded = 'medium',
  shadow = 'medium',
  className = '',
  children,
  ...props
}) => {
  const classes = classNames(
    'yyc-card',
    `yyc-card-${variant}`,
    `yyc-card-padding-${padding}`,
    `yyc-card-rounded-${rounded}`,
    `yyc-card-shadow-${shadow}`,
    className
  );

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

const CardHeader: React.FC<CardHeaderProps> = ({ className = '', children, ...props }) => (
  <div className={`yyc-card-header ${className}`} {...props}>
    {children}
  </div>
);

const CardBody: React.FC<CardBodyProps> = ({ className = '', children, ...props }) => (
  <div className={`yyc-card-body ${className}`} {...props}>
    {children}
  </div>
);

const CardFooter: React.FC<CardFooterProps> = ({ className = '', children, ...props }) => (
  <div className={`yyc-card-footer ${className}`} {...props}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;


export default Card;