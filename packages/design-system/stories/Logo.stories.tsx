import React from 'react';
import { Story, Meta } from '@storybook/react';
import Logo from '../src/components/Logo';

export default {
  title: 'Components/Logo',
  component: Logo,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['icon', 'short', 'short-en']
      },
      description: 'Logo format variant'
    },
    size: {
      control: {
        type: 'select',
        options: ['small', 'large', 'xlarge']
      },
      description: 'Size of the logo'
    },
    color: {
      control: {
        type: 'select',
        options: ['primary', 'secondary', 'accent', 'white', 'black']
      },
      description: 'Color variant of the logo'
    },
    withTagline: {
      control: 'boolean',
      description: 'Whether to display the tagline with the logo'
    }
  },
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#333333' }
      ]
    }
  }
} as Meta;

const Template: Story<typeof Logo> = (args) => <Logo {...args} />;

export const Icon = Template.bind({});
Icon.args = {
  variant: 'icon',
  size: 'large',
  color: 'primary'
};
Icon.storyName = 'Icon Only';
Icon.parameters = {
  docs: {
    description: {
      story: 'Displays only the YYC Cube icon without text'
    }
  }
};

export const ShortChinese = Template.bind({});
ShortChinese.args = {
  variant: 'short',
  size: 'large',
  color: 'primary',
  withTagline: false
};
ShortChinese.storyName = 'Short Chinese';
ShortChinese.parameters = {
  docs: {
    description: {
      story: 'Displays the YYC Cube logo with Chinese text'
    }
  }
};

export const ShortChineseWithTagline = Template.bind({});
ShortChineseWithTagline.args = {
  variant: 'short',
  size: 'large',
  color: 'primary',
  withTagline: true
};
ShortChineseWithTagline.storyName = 'Short Chinese with Tagline';

export const ShortEnglish = Template.bind({});
ShortEnglish.args = {
  variant: 'short-en',
  size: 'large',
  color: 'primary',
  withTagline: false
};
ShortEnglish.storyName = 'Short English';

// Size variants
export const SmallIcon = Template.bind({});
SmallIcon.args = {
  variant: 'icon',
  size: 'small',
  color: 'primary'
};
SmallIcon.storyName = 'Small Icon';

export const XlargeLogo = Template.bind({});
XlargeLogo.args = {
  variant: 'short',
  size: 'xlarge',
  color: 'primary',
  withTagline: true
};
XlargeLogo.storyName = 'Extra Large Logo';

// Color variants
export const SecondaryColor = Template.bind({});
SecondaryColor.args = {
  variant: 'short',
  size: 'large',
  color: 'secondary',
  withTagline: true
};
SecondaryColor.storyName = 'Secondary Color';

export const AccentColor = Template.bind({});
AccentColor.args = {
  variant: 'short',
  size: 'large',
  color: 'accent',
  withTagline: true
};
AccentColor.storyName = 'Accent Color';

export const WhiteLogoOnDark = Template.bind({});
WhiteLogoOnDark.args = {
  variant: 'short',
  size: 'large',
  color: 'white',
  withTagline: true
};
WhiteLogoOnDark.storyName = 'White Logo on Dark';
WhiteLogoOnDark.parameters = {
  backgrounds: {
    default: 'dark'
  }
};

export const BlackLogo = Template.bind({});
BlackLogo.args = {
  variant: 'short',
  size: 'large',
  color: 'black',
  withTagline: true
};
BlackLogo.storyName = 'Black Logo';

// Interactive showcase
export const InteractiveShowcase = ({ variant, size, color, withTagline }: typeof Logo) => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <Logo 
      variant={variant}
      size={size}
      color={color}
      withTagline={withTagline}
    />
    <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
      {variant === 'icon' ? 'Icon Only' : 
       variant === 'short' ? 'Chinese Version' : 'English Version'}
      {' • '}{size}
      {' • '}{color}
      {withTagline && ' • With Tagline'}
    </div>
  </div>
);
InteractiveShowcase.args = {
  variant: 'short',
  size: 'large',
  color: 'primary',
  withTagline: true
};
InteractiveShowcase.storyName = 'Interactive Showcase';
InteractiveShowcase.parameters = {
  docs: {
    description: {
      story: 'Interact with the controls below to customize the logo'
    }
  }
};