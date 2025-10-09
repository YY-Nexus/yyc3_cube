import React from 'react';
import { Story, Meta } from '@storybook/react';
import { Badge } from '../src/components/Badge';

export default {
  title: 'Components/Badge',
  component: Badge,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['default', 'primary', 'secondary', 'success', 'warning', 'error', 'info', 'dark', 'light']
      },
      description: 'Visual style and color of the badge'
    },
    size: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg']
      },
      description: 'Size of the badge'
    },
    filled: {
      control: 'boolean',
      description: 'Whether the badge is filled or outlined'
    },
    rounded: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg', 'full']
      },
      description: 'Border radius of the badge'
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

const Template: Story<typeof Badge> = (args) => <Badge {...args} />;

// Color Variants
export const Default = Template.bind({});
Default.args = {
  variant: 'default',
  children: 'Default',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Default.storyName = 'Default';

export const Primary = Template.bind({});
Primary.args = {
  variant: 'primary',
  children: 'Primary',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Primary.storyName = 'Primary';

export const Secondary = Template.bind({});
Secondary.args = {
  variant: 'secondary',
  children: 'Secondary',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Secondary.storyName = 'Secondary';

export const Success = Template.bind({});
Success.args = {
  variant: 'success',
  children: 'Success',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Success.storyName = 'Success';

export const Warning = Template.bind({});
Warning.args = {
  variant: 'warning',
  children: 'Warning',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Warning.storyName = 'Warning';

export const Error = Template.bind({});
Error.args = {
  variant: 'error',
  children: 'Error',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Error.storyName = 'Error';

export const Info = Template.bind({});
Info.args = {
  variant: 'info',
  children: 'Info',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Info.storyName = 'Info';

export const Dark = Template.bind({});
Dark.args = {
  variant: 'dark',
  children: 'Dark',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Dark.storyName = 'Dark';

export const Light = Template.bind({});
Light.args = {
  variant: 'light',
  children: 'Light',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Light.storyName = 'Light';

// Size Variants
export const SmallSize = Template.bind({});
SmallSize.args = {
  variant: 'primary',
  children: 'Small',
  size: 'sm',
  filled: true,
  rounded: 'md'
};
SmallSize.storyName = 'Small Size';

export const MediumSize = Template.bind({});
MediumSize.args = {
  variant: 'primary',
  children: 'Medium',
  size: 'md',
  filled: true,
  rounded: 'md'
};
MediumSize.storyName = 'Medium Size';

export const LargeSize = Template.bind({});
LargeSize.args = {
  variant: 'primary',
  children: 'Large',
  size: 'lg',
  filled: true,
  rounded: 'md'
};
LargeSize.storyName = 'Large Size';

// Style Variants
export const Outlined = Template.bind({});
Outlined.args = {
  variant: 'primary',
  children: 'Outlined',
  size: 'md',
  filled: false,
  rounded: 'md'
};
Outlined.storyName = 'Outlined';

export const Filled = Template.bind({});
Filled.args = {
  variant: 'primary',
  children: 'Filled',
  size: 'md',
  filled: true,
  rounded: 'md'
};
Filled.storyName = 'Filled';

// Rounded Variants
export const SharpCorners = Template.bind({});
SharpCorners.args = {
  variant: 'primary',
  children: 'Sharp',
  size: 'md',
  filled: true,
  rounded: 'sm'
};
SharpCorners.storyName = 'Sharp Corners';

export const RoundedCorners = Template.bind({});
RoundedCorners.args = {
  variant: 'primary',
  children: 'Rounded',
  size: 'md',
  filled: true,
  rounded: 'lg'
};
RoundedCorners.storyName = 'Rounded Corners';

export const PillShape = Template.bind({});
PillShape.args = {
  variant: 'primary',
  children: 'Pill',
  size: 'md',
  filled: true,
  rounded: 'full'
};
PillShape.storyName = 'Pill Shape';

// Count Badge
export const CountBadge = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
      <div style={{ textAlign: 'center' }}>
        <Badge variant="primary" size="sm" filled={true} rounded="full">1</Badge>
        <p style={{ marginTop: '8px', fontSize: '0.85rem', color: '#666' }}>Single</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Badge variant="primary" size="sm" filled={true} rounded="full">9</Badge>
        <p style={{ marginTop: '8px', fontSize: '0.85rem', color: '#666' }}>Single Digit</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Badge variant="primary" size="sm" filled={true} rounded="full">42</Badge>
        <p style={{ marginTop: '8px', fontSize: '0.85rem', color: '#666' }}>Double Digit</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Badge variant="primary" size="sm" filled={true} rounded="full">99+</Badge>
        <p style={{ marginTop: '8px', fontSize: '0.85rem', color: '#666' }}>Overflow</p>
      </div>
    </div>
  </div>
);
CountBadge.storyName = 'Count Badge';
CountBadge.parameters = {
  docs: {
    description: {
      story: 'Badges used to display numeric counts'
    }
  }
};

// Badge Group
export const BadgeGroup = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h3 style={{ margin: '0 0 16px 0' }}>Status Indicators</h3>
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="success" size="md">Active</Badge>
      <Badge variant="warning" size="md">Pending</Badge>
      <Badge variant="error" size="md">Error</Badge>
      <Badge variant="info" size="md">Updated</Badge>
      <Badge variant="default" size="md">Draft</Badge>
    </div>
  </div>
);
BadgeGroup.storyName = 'Badge Group';
BadgeGroup.parameters = {
  docs: {
    description: {
      story: 'Multiple badges displayed together'
    }
  }
};

// Badge with Icon
export const BadgeWithIcon = () => {
  // Mock icons
  const CheckIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginRight: '4px' }}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );

  const AlertIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginRight: '4px' }}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );

  const InfoIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginRight: '4px' }}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <Badge variant="success" size="md">
          <CheckIcon /> Success
        </Badge>
        <Badge variant="warning" size="md">
          <AlertIcon /> Warning
        </Badge>
        <Badge variant="info" size="md">
          <InfoIcon /> Info
        </Badge>
      </div>
    </div>
  );
};
BadgeWithIcon.storyName = 'Badge with Icon';
BadgeWithIcon.parameters = {
  docs: {
    description: {
      story: 'Badges containing icons alongside text'
    }
  }
};

// Interactive Showcase
export const InteractiveShowcase = ({ variant, size, filled, rounded }: typeof Badge) => {
  const [count, setCount] = React.useState(1);
  
  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '16px', textAlign: 'center' }}>
        <Badge 
          variant={variant}
          size={size}
          filled={filled}
          rounded={rounded}
        >
          {count > 99 ? '99+' : count}
        </Badge>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
        <button 
          onClick={() => setCount(prev => Math.max(1, prev - 1))}
          disabled={count <= 1}
          style={{
            padding: '8px 16px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            backgroundColor: count <= 1 ? '#f5f5f5' : '#fff',
            cursor: count <= 1 ? 'not-allowed' : 'pointer'
          }}
        >
          - Decrease
        </button>
        <button 
          onClick={() => setCount(prev => prev + 1)}
          style={{
            padding: '8px 16px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            backgroundColor: '#fff',
            cursor: 'pointer'
          }}
        >
          + Increase
        </button>
      </div>
      
      <div style={{ 
        padding: '16px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '8px',
        fontSize: '0.9rem'
      }}>
        <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>Badge Configuration:</p>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li><strong>Variant:</strong> {variant}</li>
          <li><strong>Size:</strong> {size}</li>
          <li><strong>Filled:</strong> {filled ? 'Yes' : 'No'}</li>
          <li><strong>Rounded:</strong> {rounded}</li>
        </ul>
      </div>
    </div>
  );
};
InteractiveShowcase.args = {
  variant: 'primary',
  size: 'md',
  filled: true,
  rounded: 'md'
};
InteractiveShowcase.storyName = 'Interactive Showcase';
InteractiveShowcase.parameters = {
  docs: {
    description: {
      story: 'Experiment with different badge properties using the controls below'
    }
  },
  layout: 'padded'
};

// Contextual Examples

export const NotificationBadge = () => (
  <div style={{ 
    backgroundColor: '#fff', 
    padding: '20px', 
    borderRadius: '8px', 
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    maxWidth: '400px',
    margin: '0 auto'
  }}>
    <div style={{ 
      width: '48px', 
      height: '48px', 
      backgroundColor: '#f0f0f0', 
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '16px',
      position: 'relative'
    }}>
      <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>✉</span>
      <Badge 
        variant="error" 
        size="sm" 
        filled={true} 
        rounded="full"
        style={{ 
          position: 'absolute', 
          top: '-4px', 
          right: '-4px',
          minWidth: '20px',
          height: '20px',
          padding: '0 6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        5
      </Badge>
    </div>
    <div>
      <h4 style={{ margin: 0 }}>New Messages</h4>
      <p style={{ margin: '4px 0 0 0', color: '#666', fontSize: '0.9rem' }}>You have 5 unread messages</p>
    </div>
  </div>
);
NotificationBadge.storyName = 'Notification Badge';
NotificationBadge.parameters = {
  docs: {
    description: {
      story: 'Badge used to indicate notifications or unread items'
    }
  }
};

export const StatusIndicator = () => (
  <div style={{ 
    backgroundColor: '#fff', 
    padding: '24px', 
    borderRadius: '8px', 
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    maxWidth: '400px',
    margin: '0 auto'
  }}>
    <h3 style={{ margin: '0 0 16px 0' }}>Project Status</h3>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>Frontend Development</span>
        <Badge variant="success" size="sm">Completed</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>Backend Integration</span>
        <Badge variant="warning" size="sm">In Progress</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>Database Migration</span>
        <Badge variant="info" size="sm">Pending</Badge>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>API Documentation</span>
        <Badge variant="error" size="sm">Delayed</Badge>
      </div>
    </div>
  </div>
);
StatusIndicator.storyName = 'Status Indicator';
StatusIndicator.parameters = {
  docs: {
    description: {
      story: 'Badges used to indicate status in a project dashboard'
    }
  }
};