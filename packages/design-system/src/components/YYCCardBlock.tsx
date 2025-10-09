import React from 'react';
import PropTypes from 'prop-types';
import Card from './Card';
import Button from './Button';
import Logo from './Logo';
import './YYCCardBlock.css';

interface YYCCardBlockProps {
  title?: string;
  content?: string;
  buttonText?: string;
  variant?: 'elevated' | 'outlined' | 'filled';
  showLogo?: boolean;
  showTagline?: boolean;
  logoVariant?: 'icon' | 'short' | 'short-en' | 'full';
  onClick?: () => void;
  className?: string;
}

const YYCCardBlock: React.FC<YYCCardBlockProps> = ({
  title = '言语云立方',
  content = '以言语驱动服务，以语言连接需求',
  buttonText = '了解更多',
  variant = 'elevated',
  showLogo = true,
  showTagline = false,
  logoVariant = 'short',
  onClick,
  className = '',
}) => {
  return (
    <Card variant={variant} className={`yyc-card-block ${className}`}>
      <Card.Header>
        {showLogo && <Logo variant={logoVariant} size="medium" withTagline={showTagline} />}
      </Card.Header>
      <Card.Body>
        <h3 className="yyc-card-block-title">{title}</h3>
        <div className="yyc-card-block-content">{content}</div>
      </Card.Body>
      <Card.Footer>
        <Button variant="primary" size="medium" onClick={onClick}>
          {buttonText}
        </Button>
      </Card.Footer>
    </Card>
  );
};

YYCCardBlock.propTypes = {
  title: PropTypes.string,
  content: PropTypes.string,
  buttonText: PropTypes.string,
  variant: PropTypes.oneOf(['elevated', 'outlined', 'filled']),
  showLogo: PropTypes.bool,
  showTagline: PropTypes.bool,
  logoVariant: PropTypes.oneOf(['icon', 'short', 'short-en', 'full']),
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export default YYCCardBlock;