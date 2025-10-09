import React from 'react';
import { Story, Meta } from '@storybook/react';
import Card from '../src/components/Card';
import Button from '../src/components/Button';
import Badge from '../src/components/Badge';
import Input from '../src/components/Input';

const { Header, Body, Footer } = Card;

export default {
  title: 'Components/Card',
  component: Card,
  argTypes: {
    variant: {
      control: {
        type: 'select',
        options: ['elevated', 'outlined', 'filled']
      },
      description: 'Visual style of the card'
    },
    padding: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg']
      },
      description: 'Padding inside the card'
    },
    rounded: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg', 'xl', 'full']
      },
      description: 'Border radius of the card'
    },
    shadow: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg']
      },
      description: 'Shadow intensity of the card'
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

const Template: Story<typeof Card> = (args) => (
  <Card {...args}>
    <Header>
      <h3>Card Title</h3>
    </Header>
    <Body>
      <p>Card content goes here.</p>
    </Body>
    <Footer>
      <Button variant="primary">Action</Button>
    </Footer>
  </Card>
);

export const Default = Template.bind({});
Default.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'md',
  shadow: 'md'
};
Default.storyName = 'Default Card';

// Variant examples
export const Elevated = Template.bind({});
Elevated.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'md',
  shadow: 'md'
};
Elevated.storyName = 'Elevated Card';

export const Outlined = Template.bind({});
Outlined.args = {
  variant: 'outlined',
  padding: 'md',
  rounded: 'md',
  shadow: 'sm'
};
Outlined.storyName = 'Outlined Card';

export const Filled = Template.bind({});
Filled.args = {
  variant: 'filled',
  padding: 'md',
  rounded: 'md',
  shadow: 'sm'
};
Filled.storyName = 'Filled Card';

// Padding examples
export const SmallPadding = Template.bind({});
SmallPadding.args = {
  variant: 'elevated',
  padding: 'sm',
  rounded: 'md',
  shadow: 'md'
};
SmallPadding.storyName = 'Small Padding';

export const LargePadding = Template.bind({});
LargePadding.args = {
  variant: 'elevated',
  padding: 'lg',
  rounded: 'md',
  shadow: 'md'
};
LargePadding.storyName = 'Large Padding';

// Radius examples
export const SharpCorners = Template.bind({});
SharpCorners.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'sm',
  shadow: 'md'
};
SharpCorners.storyName = 'Sharp Corners';

export const RoundedCorners = Template.bind({});
RoundedCorners.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'lg',
  shadow: 'md'
};
RoundedCorners.storyName = 'Rounded Corners';

export const FullRadius = Template.bind({});
FullRadius.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'full',
  shadow: 'md'
};
FullRadius.storyName = 'Full Radius';

// Shadow examples
export const SubtleShadow = Template.bind({});
SubtleShadow.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'md',
  shadow: 'sm'
};
SubtleShadow.storyName = 'Subtle Shadow';

export const StrongShadow = Template.bind({});
StrongShadow.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'md',
  shadow: 'lg'
};
StrongShadow.storyName = 'Strong Shadow';

// Complex card example
export const ComplexCard = () => (
  <Card variant="elevated" padding="lg" shadow="lg">
    <Header>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Project Dashboard</h3>
          <p style={{ margin: '4px 0 0 0', color: '#666', fontSize: '0.9rem' }}>Overview of your current projects</p>
        </div>
        <Badge variant="success">Active</Badge>
      </div>
    </Header>
    <Body>
      <div style={{ marginBottom: '16px' }}>
        <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Project Statistics</h4>
        <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
          <div style={{ flex: 1, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Total Projects</p>
            <p style={{ margin: '4px 0 0 0', fontSize: '1.5rem', fontWeight: 'bold' }}>12</p>
          </div>
          <div style={{ flex: 1, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>In Progress</p>
            <p style={{ margin: '4px 0 0 0', fontSize: '1.5rem', fontWeight: 'bold' }}>5</p>
          </div>
          <div style={{ flex: 1, padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Completed</p>
            <p style={{ margin: '4px 0 0 0', fontSize: '1.5rem', fontWeight: 'bold' }}>7</p>
          </div>
        </div>
      </div>
      <div>
        <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Quick Actions</h4>
        <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
          <Button variant="primary" style={{ flex: 1 }}>Create New</Button>
          <Button variant="secondary" style={{ flex: 1 }}>View All</Button>
          <Button variant="ghost" style={{ flex: 1 }}>Export Data</Button>
        </div>
      </div>
    </Body>
    <Footer>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#666', fontSize: '0.9rem' }}>Last updated: Today, 2:30 PM</span>
        <Button variant="ghost" size="sm">Refresh</Button>
      </div>
    </Footer>
  </Card>
);
ComplexCard.storyName = 'Complex Card';
ComplexCard.parameters = {
  docs: {
    description: {
      story: 'A complex card with headers, statistics, and actions'
    }
  }
};

// Form card example
export const FormCard = () => (
  <Card variant="outlined" padding="lg">
    <Header>
      <h3 style={{ margin: 0 }}>User Registration</h3>
    </Header>
    <Body>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Full Name</label>
          <Input placeholder="Enter your full name" />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Email Address</label>
          <Input type="email" placeholder="Enter your email" />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>Password</label>
          <Input type="password" placeholder="Create a password" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" id="terms" />
          <label htmlFor="terms" style={{ fontSize: '0.9rem' }}>I agree to the terms and conditions</label>
        </div>
      </div>
    </Body>
    <Footer>
      <Button variant="primary" style={{ width: '100%' }}>Register</Button>
    </Footer>
  </Card>
);
FormCard.storyName = 'Form Card';
FormCard.parameters = {
  docs: {
    description: {
      story: 'A card containing a form with various input fields'
    }
  }
};

// Interactive showcase
export const InteractiveShowcase = ({ variant, padding, rounded, shadow }: typeof Card) => (
  <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
    <Card 
      variant={variant}
      padding={padding}
      rounded={rounded}
      shadow={shadow}
    >
      <Header>
        <h3 style={{ margin: 0 }}>Interactive Card</h3>
      </Header>
      <Body>
        <p style={{ marginBottom: '16px' }}>Customize this card using the controls below.</p>
        <div style={{ display: 'grid', gap: '12px', fontSize: '0.9rem' }}>
          <div><strong>Variant:</strong> {variant}</div>
          <div><strong>Padding:</strong> {padding}</div>
          <div><strong>Rounded:</strong> {rounded}</div>
          <div><strong>Shadow:</strong> {shadow}</div>
        </div>
      </Body>
      <Footer>
        <Button variant="primary" style={{ width: '100%' }}>Apply Changes</Button>
      </Footer>
    </Card>
  </div>
);
InteractiveShowcase.args = {
  variant: 'elevated',
  padding: 'md',
  rounded: 'md',
  shadow: 'md'
};
InteractiveShowcase.storyName = 'Interactive Showcase';
InteractiveShowcase.parameters = {
  docs: {
    description: {
      story: 'Experiment with different card properties using the controls below'
    }
  }
};