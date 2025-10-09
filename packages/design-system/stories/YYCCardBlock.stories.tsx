import React from 'react';
import { Story, Meta } from '@storybook/react';
import YYCCardBlock from '../src/components/YYCCardBlock';

export default {
  title: 'Components/YYCCardBlock',
  component: YYCCardBlock,
  argTypes: {
    title: {
      control: 'text',
      description: 'Title of the card block'
    },
    description: {
      control: 'text',
      description: 'Description text for the card block'
    },
    logoType: {
      control: {
        type: 'select',
        options: ['icon', 'short-zh', 'short-en', 'full-zh', 'full-en']
      },
      description: 'Type of logo to display'
    },
    showTagline: {
      control: 'boolean',
      description: 'Whether to show the tagline under the logo'
    },
    logoColor: {
      control: {
        type: 'select',
        options: ['primary', 'secondary', 'accent', 'success', 'warning', 'danger', 'info', 'dark', 'light']
      },
      description: 'Color of the logo'
    },
    logoSize: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg', 'xl']
      },
      description: 'Size of the logo'
    },
    hasBorder: {
      control: 'boolean',
      description: 'Whether to display a border around the card'
    },
    hasShadow: {
      control: 'boolean',
      description: 'Whether to display a shadow effect'
    },
    isClickable: {
      control: 'boolean',
      description: 'Whether the card is clickable'
    }
  },
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#f5f5f5' },
        { name: 'dark', value: '#333333' }
      ]
    }
  }
} as Meta;

const Template: Story<typeof YYCCardBlock> = (args) => (
  <YYCCardBlock {...args} />
);

export const Default = Template.bind({});
Default.args = {
  title: 'YYC Cube Design System',
  description: 'A comprehensive UI component library for modern web applications.',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
Default.storyName = 'Default Card Block';

// Logo Type Variations
export const IconLogo = Template.bind({});
IconLogo.args = {
  title: 'YYC Cube',
  description: 'Simplified icon-only representation',
  logoType: 'icon',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
IconLogo.storyName = 'Icon Logo';

export const ShortChineseLogo = Template.bind({});
ShortChineseLogo.args = {
  title: '中文短名称',
  description: '使用中文短名称格式的Logo',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
ShortChineseLogo.storyName = 'Short Chinese Logo';

export const ShortEnglishLogo = Template.bind({});
ShortEnglishLogo.args = {
  title: 'Short English',
  description: 'Logo with short English format',
  logoType: 'short-en',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
ShortEnglishLogo.storyName = 'Short English Logo';

export const FullChineseLogo = Template.bind({});
FullChineseLogo.args = {
  title: '完整中文名称',
  description: '展示完整中文名称的Logo样式',
  logoType: 'full-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
FullChineseLogo.storyName = 'Full Chinese Logo';

export const FullEnglishLogo = Template.bind({});
FullEnglishLogo.args = {
  title: 'Full English Name',
  description: 'Logo with full English name format',
  logoType: 'full-en',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
FullEnglishLogo.storyName = 'Full English Logo';

// Logo Size Variations
export const SmallLogo = Template.bind({});
SmallLogo.args = {
  title: 'Small Logo',
  description: 'This card uses a small logo size',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'sm',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
SmallLogo.storyName = 'Small Logo';

export const MediumLogo = Template.bind({});
MediumLogo.args = {
  title: 'Medium Logo',
  description: 'This card uses a medium logo size',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'md',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
MediumLogo.storyName = 'Medium Logo';

export const LargeLogo = Template.bind({});
LargeLogo.args = {
  title: 'Large Logo',
  description: 'This card uses a large logo size',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
LargeLogo.storyName = 'Large Logo';

export const ExtraLargeLogo = Template.bind({});
ExtraLargeLogo.args = {
  title: 'Extra Large Logo',
  description: 'This card uses an extra large logo size',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'xl',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
ExtraLargeLogo.storyName = 'Extra Large Logo';

// Logo Color Variations
export const PrimaryColor = Template.bind({});
PrimaryColor.args = {
  title: 'Primary Color',
  description: 'Logo with primary color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
PrimaryColor.storyName = 'Primary Color';

export const SecondaryColor = Template.bind({});
SecondaryColor.args = {
  title: 'Secondary Color',
  description: 'Logo with secondary color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'secondary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
SecondaryColor.storyName = 'Secondary Color';

export const AccentColor = Template.bind({});
AccentColor.args = {
  title: 'Accent Color',
  description: 'Logo with accent color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'accent',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
AccentColor.storyName = 'Accent Color';

export const SuccessColor = Template.bind({});
SuccessColor.args = {
  title: 'Success Color',
  description: 'Logo with success color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'success',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
SuccessColor.storyName = 'Success Color';

export const WarningColor = Template.bind({});
WarningColor.args = {
  title: 'Warning Color',
  description: 'Logo with warning color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'warning',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
WarningColor.storyName = 'Warning Color';

export const DangerColor = Template.bind({});
DangerColor.args = {
  title: 'Danger Color',
  description: 'Logo with danger color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'danger',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
DangerColor.storyName = 'Danger Color';

export const InfoColor = Template.bind({});
InfoColor.args = {
  title: 'Info Color',
  description: 'Logo with info color',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'info',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
InfoColor.storyName = 'Info Color';

// Border and Shadow Variations
export const WithBorder = Template.bind({});
WithBorder.args = {
  title: 'With Border',
  description: 'Card with border styling',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: true,
  hasShadow: false,
  isClickable: false
};
WithBorder.storyName = 'With Border';

export const WithoutShadow = Template.bind({});
WithoutShadow.args = {
  title: 'Without Shadow',
  description: 'Card without shadow effect',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: false,
  isClickable: false
};
WithoutShadow.storyName = 'Without Shadow';

export const WithBorderAndShadow = Template.bind({});
WithBorderAndShadow.args = {
  title: 'With Border and Shadow',
  description: 'Card with both border and shadow',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: true,
  hasShadow: true,
  isClickable: false
};
WithBorderAndShadow.storyName = 'With Border and Shadow';

// Clickable State
export const ClickableCard = Template.bind({});
ClickableCard.args = {
  title: 'Clickable Card',
  description: 'This card is interactive and clickable',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: true
};
ClickableCard.storyName = 'Clickable Card';
ClickableCard.parameters = {
  docs: {
    description: {
      story: 'This card has hover effects and can trigger an action when clicked'
    }
  }
};

// With Tagline
export const WithTagline = Template.bind({});
WithTagline.args = {
  title: 'With Tagline',
  description: 'Card displaying the logo with tagline',
  logoType: 'short-zh',
  showTagline: true,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: false
};
WithTagline.storyName = 'With Tagline';

// Interactive Showcase
export const InteractiveShowcase = ({ 
  title, 
  description, 
  logoType, 
  showTagline, 
  logoColor, 
  logoSize, 
  hasBorder, 
  hasShadow, 
  isClickable 
}: typeof YYCCardBlock) => {
  const [clicked, setClicked] = React.useState(false);
  const handleClick = () => {
    if (isClickable) {
      setClicked(!clicked);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <YYCCardBlock
        title={title}
        description={description}
        logoType={logoType}
        showTagline={showTagline}
        logoColor={logoColor}
        logoSize={logoSize}
        hasBorder={hasBorder}
        hasShadow={hasShadow}
        isClickable={isClickable}
        onClick={handleClick}
      />
      
      {isClickable && (
        <div style={{
          marginTop: '16px',
          padding: '12px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: clicked ? '#10b981' : '#666' }}>
            {clicked ? 'Card clicked!' : 'Click the card to test interaction'}
          </p>
        </div>
      )}
    </div>
  );
};
InteractiveShowcase.args = {
  title: 'Interactive Card Block',
  description: 'Customize this card block using the controls below',
  logoType: 'short-zh',
  showTagline: false,
  logoColor: 'primary',
  logoSize: 'lg',
  hasBorder: false,
  hasShadow: true,
  isClickable: true
};
InteractiveShowcase.storyName = 'Interactive Showcase';
InteractiveShowcase.parameters = {
  docs: {
    description: {
      story: 'Experiment with different card block properties using the controls below'
    }
  }
};

// Group of Card Blocks
export const CardBlockGrid = () => {
  const cardConfigs = [
    {
      title: 'Design System',
      description: 'A comprehensive UI component library',
      logoType: 'short-zh',
      logoColor: 'primary',
      logoSize: 'md',
      hasShadow: true
    },
    {
      title: 'Analytics Dashboard',
      description: 'Data visualization and insights',
      logoType: 'short-en',
      logoColor: 'secondary',
      logoSize: 'md',
      hasShadow: true
    },
    {
      title: '用户管理',
      description: '用户账户与权限控制',
      logoType: 'icon',
      logoColor: 'success',
      logoSize: 'md',
      hasShadow: true
    },
    {
      title: 'Content Management',
      description: 'Create and manage digital content',
      logoType: 'full-en',
      logoColor: 'info',
      logoSize: 'md',
      hasShadow: true
    }
  ];

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
      gap: '20px', 
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      {cardConfigs.map((config, index) => (
        <YYCCardBlock
          key={index}
          title={config.title}
          description={config.description}
          logoType={config.logoType}
          logoColor={config.logoColor}
          logoSize={config.logoSize}
          hasShadow={config.hasShadow}
          isClickable={true}
        />
      ))}
    </div>
  );
};
CardBlockGrid.storyName = 'Card Block Grid';
CardBlockGrid.parameters = {
  docs: {
    description: {
      story: 'Multiple card blocks displayed in a grid layout'
    }
  },
  layout: 'fullscreen'
};