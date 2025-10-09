import React from 'react';
import { Story, Meta } from '@storybook/react';
import Button from '../src/components/Button';

// Mock icons for demonstration
const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16" />
  </svg>
);

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['primary', 'secondary', 'ghost', 'danger', 'success', 'warning', 'info']
      },
      description: 'Visual style of the button'
    },
    size: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg', 'xl']
      },
      description: 'Size of the button'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled'
    },
    loading: {
      control: 'boolean',
      description: 'Whether the button shows a loading state'
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the button spans full width'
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

const Template: Story<typeof Button> = (args) => <Button {...args} />;

// Basic Variants
export const Primary = Template.bind({});
Primary.args = {
  variant: 'primary',
  children: 'Primary Button',
  size: 'md'
};
Primary.storyName = 'Primary';

export const Secondary = Template.bind({});
Secondary.args = {
  variant: 'secondary',
  children: 'Secondary Button',
  size: 'md'
};
Secondary.storyName = 'Secondary';

export const Ghost = Template.bind({});
Ghost.args = {
  variant: 'ghost',
  children: 'Ghost Button',
  size: 'md'
};
Ghost.storyName = 'Ghost';

// Color Variants
export const Success = Template.bind({});
Success.args = {
  variant: 'success',
  children: 'Success Button',
  size: 'md'
};
Success.storyName = 'Success';

export const Danger = Template.bind({});
Danger.args = {
  variant: 'danger',
  children: 'Danger Button',
  size: 'md'
};
Danger.storyName = 'Danger';

export const Warning = Template.bind({});
Warning.args = {
  variant: 'warning',
  children: 'Warning Button',
  size: 'md'
};
Warning.storyName = 'Warning';

export const Info = Template.bind({});
Info.args = {
  variant: 'info',
  children: 'Info Button',
  size: 'md'
};
Info.storyName = 'Info';

// Size Variants
export const SmallSize = Template.bind({});
SmallSize.args = {
  variant: 'primary',
  children: 'Small Button',
  size: 'sm'
};
SmallSize.storyName = 'Small Size';

export const MediumSize = Template.bind({});
MediumSize.args = {
  variant: 'primary',
  children: 'Medium Button',
  size: 'md'
};
MediumSize.storyName = 'Medium Size';

export const LargeSize = Template.bind({});
LargeSize.args = {
  variant: 'primary',
  children: 'Large Button',
  size: 'lg'
};
LargeSize.storyName = 'Large Size';

export const ExtraLargeSize = Template.bind({});
ExtraLargeSize.args = {
  variant: 'primary',
  children: 'Extra Large Button',
  size: 'xl'
};
ExtraLargeSize.storyName = 'Extra Large Size';

// States
export const Disabled = Template.bind({});
Disabled.args = {
  variant: 'primary',
  children: 'Disabled Button',
  size: 'md',
  disabled: true
};
Disabled.storyName = 'Disabled';

export const Loading = Template.bind({});
Loading.args = {
  variant: 'primary',
  children: 'Loading...',
  size: 'md',
  loading: true
};
Loading.storyName = 'Loading';

// Full Width
export const FullWidth = Template.bind({});
FullWidth.args = {
  variant: 'primary',
  children: 'Full Width Button',
  size: 'md',
  fullWidth: true
};
FullWidth.storyName = 'Full Width';
FullWidth.parameters = {
  layout: 'padded',
  docs: {
    description: {
      story: 'This button spans the full width of its container'
    }
  }
};

// Icon Buttons
export const IconRight = () => (
  <Button variant="primary">
    Continue <ArrowRightIcon />
  </Button>
);
IconRight.storyName = 'Icon Right';
IconRight.parameters = {
  docs: {
    description: {
      story: 'Button with icon to the right of text'
    }
  }
};

export const IconLeft = () => (
  <Button variant="secondary">
    <CheckIcon /> Accept
  </Button>
);
IconLeft.storyName = 'Icon Left';
IconLeft.parameters = {
  docs: {
    description: {
      story: 'Button with icon to the left of text'
    }
  }
};

export const IconOnly = () => (
  <Button variant="ghost" size="sm">
    <RefreshIcon />
  </Button>
);
IconOnly.storyName = 'Icon Only';
IconOnly.parameters = {
  docs: {
    description: {
      story: 'Button with icon only (no text)'
    }
  }
};

// Button Groups
export const ButtonGroup = () => (
  <div style={{ display: 'flex', gap: '8px' }}>
    <Button variant="secondary">Left</Button>
    <Button variant="primary">Center</Button>
    <Button variant="secondary">Right</Button>
  </div>
);
ButtonGroup.storyName = 'Button Group';
ButtonGroup.parameters = {
  docs: {
    description: {
      story: 'Multiple buttons grouped together'
    }
  }
};

export const ToggleButtons = () => {
  const [active, setActive] = React.useState(0);
  const options = ['Option 1', 'Option 2', 'Option 3'];
  
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      {options.map((option, index) => (
        <Button
          key={index}
          variant={active === index ? 'primary' : 'secondary'}
          onClick={() => setActive(index)}
        >
          {option}
        </Button>
      ))}
    </div>
  );
};
ToggleButtons.storyName = 'Toggle Buttons';
ToggleButtons.parameters = {
  docs: {
    description: {
      story: 'Buttons that can be toggled between active and inactive states'
    }
  }
};

// Interactive Showcase
export const InteractiveShowcase = ({ variant, size, disabled, loading, fullWidth }: typeof Button) => (
  <div style={{ maxWidth: fullWidth ? '100%' : '400px', padding: '20px' }}>
    <Button 
      variant={variant}
      size={size}
      disabled={disabled}
      loading={loading}
      fullWidth={fullWidth}
    >
      {loading ? 'Processing...' : `Interactive Button`}
    </Button>
    
    {!disabled && !loading && (
      <div style={{
        marginTop: '16px',
        padding: '12px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px'
      }}>
        <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>Button Configuration:</p>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li><strong>Variant:</strong> {variant}</li>
          <li><strong>Size:</strong> {size}</li>
          <li><strong>Disabled:</strong> {disabled ? 'Yes' : 'No'}</li>
          <li><strong>Loading:</strong> {loading ? 'Yes' : 'No'}</li>
          <li><strong>Full Width:</strong> {fullWidth ? 'Yes' : 'No'}</li>
        </ul>
      </div>
    )}
  </div>
);
InteractiveShowcase.args = {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false
};
InteractiveShowcase.storyName = 'Interactive Showcase';
InteractiveShowcase.parameters = {
  layout: 'padded',
  docs: {
    description: {
      story: 'Experiment with different button properties using the controls below'
    }
  }
};

// Contextual Button Examples
export const FormSubmitButton = () => (
  <div style={{ 
    backgroundColor: '#fff', 
    padding: '24px', 
    borderRadius: '8px', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    maxWidth: '400px'
  }}>
    <h3 style={{ margin: '0 0 16px 0' }}>Sample Form</h3>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Name</label>
        <input 
          type="text" 
          placeholder="Enter your name" 
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Email</label>
        <input 
          type="email" 
          placeholder="Enter your email" 
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
      </div>
    </div>
    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
      <Button variant="secondary">Cancel</Button>
      <Button variant="primary">Submit</Button>
    </div>
  </div>
);
FormSubmitButton.storyName = 'Form Submit';
FormSubmitButton.parameters = {
  docs: {
    description: {
      story: 'Buttons used in a form context'
    }
  }
};

export const NotificationActions = () => (
  <div style={{ 
    backgroundColor: '#fff', 
    padding: '16px', 
    borderRadius: '8px', 
    borderLeft: '4px solid #3b82f6',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '400px'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
      <InfoIcon style={{ color: '#3b82f6' }} />
      <h4 style={{ margin: 0 }}>New Update Available</h4>
    </div>
    <p style={{ margin: '0 0 16px 0', color: '#666', fontSize: '0.95rem' }}>
      A new version of the application has been released with improved features.
    </p>
    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
      <Button variant="secondary" size="sm">Later</Button>
      <Button variant="primary" size="sm">Update Now</Button>
    </div>
  </div>
);
NotificationActions.storyName = 'Notification Actions';
NotificationActions.parameters = {
  docs: {
    description: {
      story: 'Buttons used in a notification context'
    }
  }
};