import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';
import { Input, InputProps } from '../src/components/Input';

export default {
  title: 'Components/Input',
  component: Input,
  argTypes: {
    type: {
      control: {
        type: 'select',
        options: ['text', 'password', 'email', 'number', 'tel', 'url', 'search']
      },
      description: 'The type of input field'
    },
    size: {
      control: {
        type: 'select',
        options: ['sm', 'md', 'lg']
      },
      description: 'Size of the input field'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled'
    },
    error: {
      control: 'boolean',
      description: 'Whether the input has an error state'
    },
    required: {
      control: 'boolean',
      description: 'Whether the input is required'
    },
    readOnly: {
      control: 'boolean',
      description: 'Whether the input is read-only'
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the input'
    },
    maxLength: {
      control: 'number',
      description: 'Maximum number of characters allowed'
    },
    variant: {
      control: {
        type: 'select',
        options: ['default', 'outlined', 'filled']
      },
      description: 'Visual style of the input'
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
} as Meta<typeof Input>;

const Template: Story<InputProps> = (args) => {
  const [value, setValue] = useState('');
  return (
    <Input
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

// Basic Variants
export const Default = Template.bind({});
Default.args = {
  placeholder: 'Enter text here',
  type: 'text',
  size: 'md',
  variant: 'default'
};
Default.storyName = 'Default';

// Input Types
export const TextInput = Template.bind({});
TextInput.args = {
  placeholder: 'Text input',
  type: 'text',
  size: 'md',
  variant: 'default'
};
TextInput.storyName = 'Text Input';

export const PasswordInput = Template.bind({});
PasswordInput.args = {
  placeholder: 'Password input',
  type: 'password',
  size: 'md',
  variant: 'default'
};
PasswordInput.storyName = 'Password Input';

export const EmailInput = Template.bind({});
EmailInput.args = {
  placeholder: 'Email address',
  type: 'email',
  size: 'md',
  variant: 'default'
};
EmailInput.storyName = 'Email Input';

export const NumberInput = Template.bind({});
NumberInput.args = {
  placeholder: 'Enter a number',
  type: 'number',
  size: 'md',
  variant: 'default'
};
NumberInput.storyName = 'Number Input';

export const PhoneInput = Template.bind({});
PhoneInput.args = {
  placeholder: 'Phone number',
  type: 'tel',
  size: 'md',
  variant: 'default'
};
PhoneInput.storyName = 'Phone Input';

export const UrlInput = Template.bind({});
UrlInput.args = {
  placeholder: 'Website URL',
  type: 'url',
  size: 'md',
  variant: 'default'
};
UrlInput.storyName = 'URL Input';

export const SearchInput = Template.bind({});
SearchInput.args = {
  placeholder: 'Search...',
  type: 'search',
  size: 'md',
  variant: 'default'
};
SearchInput.storyName = 'Search Input';

// Size Variants
export const SmallSize = Template.bind({});
SmallSize.args = {
  placeholder: 'Small input',
  type: 'text',
  size: 'sm',
  variant: 'default'
};
SmallSize.storyName = 'Small Size';

export const MediumSize = Template.bind({});
MediumSize.args = {
  placeholder: 'Medium input',
  type: 'text',
  size: 'md',
  variant: 'default'
};
MediumSize.storyName = 'Medium Size';

export const LargeSize = Template.bind({});
LargeSize.args = {
  placeholder: 'Large input',
  type: 'text',
  size: 'lg',
  variant: 'default'
};
LargeSize.storyName = 'Large Size';

// State Variants
export const Disabled = Template.bind({});
Disabled.args = {
  placeholder: 'Disabled input',
  type: 'text',
  size: 'md',
  disabled: true,
  variant: 'default'
};
Disabled.storyName = 'Disabled';

export const ErrorState = Template.bind({});
ErrorState.args = {
  placeholder: 'Input with error',
  type: 'text',
  size: 'md',
  error: true,
  variant: 'default'
};
ErrorState.storyName = 'Error State';

export const ReadOnly = Template.bind({});
ReadOnly.args = {
  defaultValue: 'Read-only text',
  type: 'text',
  size: 'md',
  readOnly: true,
  variant: 'default'
};
ReadOnly.storyName = 'Read Only';

export const WithInitialValue = () => {
  const [value] = useState('Initial value');
  return <Input placeholder="With initial value" type="text" size="md" value={value} onChange={() => {}} />;
};
WithInitialValue.storyName = 'With Initial Value';

// Visual Variants
export const OutlinedVariant = Template.bind({});
OutlinedVariant.args = {
  placeholder: 'Outlined input',
  type: 'text',
  size: 'md',
  variant: 'outlined'
};
OutlinedVariant.storyName = 'Outlined Variant';

export const FilledVariant = Template.bind({});
FilledVariant.args = {
  placeholder: 'Filled input',
  type: 'text',
  size: 'md',
  variant: 'filled'
};
FilledVariant.storyName = 'Filled Variant';

// Character Limit
export const WithCharacterLimit = () => {
  const [value, setValue] = useState('');
  const maxLength = 20;
  
  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <Input
        placeholder={`Max ${maxLength} characters`}
        type="text"
        size="md"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={maxLength}
      />
      <div style={{
        textAlign: 'right',
        fontSize: '0.8rem',
        marginTop: '4px',
        color: value.length >= maxLength ? '#dc2626' : '#6b7280'
      }}>
        {value.length}/{maxLength}
      </div>
    </div>
  );
};
WithCharacterLimit.storyName = 'With Character Limit';

// With Label
export const WithLabel = () => {
  const [value, setValue] = useState('');
  
  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <label style={{
        display: 'block',
        marginBottom: '8px',
        fontWeight: '500',
        fontSize: '0.9rem'
      }}>
        Full Name
      </label>
      <Input
        placeholder="Enter your full name"
        type="text"
        size="md"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};
WithLabel.storyName = 'With Label';

// With Helper Text
export const WithHelperText = () => {
  const [value, setValue] = useState('');
  
  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <Input
        placeholder="Enter your username"
        type="text"
        size="md"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p style={{
        fontSize: '0.8rem',
        marginTop: '4px',
        color: '#6b7280'
      }}>
        Username must be between 4-20 characters and can contain letters, numbers and underscores.
      </p>
    </div>
  );
};
WithHelperText.storyName = 'With Helper Text';

// Input with Icon
export const WithIcon = () => {
  // Mock icons
  const SearchIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
  
  const [value, setValue] = useState('');
  
  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <div style={{
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#9ca3af'
        }}>
          <SearchIcon />
        </div>
        <Input
          placeholder="Search..."
          type="text"
          size="md"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={{ paddingLeft: '36px' }}
        />
      </div>
    </div>
  );
};
WithIcon.storyName = 'With Icon';

// Interactive Showcase
export const InteractiveShowcase = () => {
  const [inputValue, setInputValue] = useState('');
  const [inputType, setInputType] = useState<'text' | 'password'>('text');
  const [inputSize, setInputSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [inputVariant, setInputVariant] = useState<'default' | 'outlined' | 'filled'>('default');
  const [isDisabled, setIsDisabled] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  return (
    <div style={{ 
      padding: '24px', 
      maxWidth: '450px', 
      margin: '0 auto',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: '0 0 20px 0' }}>Input Customizer</h3>
      
      <div style={{ marginBottom: '20px' }}>
        <Input
          placeholder={`Type something in ${inputType} input...`}
          type={inputType}
          size={inputSize}
          variant={inputVariant}
          disabled={isDisabled}
          error={hasError}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.85rem', fontWeight: '500' }}>Input Type</label>
          <select 
            value={inputType} 
            onChange={(e) => setInputType(e.target.value as 'text' | 'password')}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '0.85rem'
            }}
          >
            <option value="text">Text</option>
            <option value="password">Password</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.85rem', fontWeight: '500' }}>Size</label>
          <select 
            value={inputSize} 
            onChange={(e) => setInputSize(e.target.value as 'sm' | 'md' | 'lg')}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '0.85rem'
            }}
          >
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.85rem', fontWeight: '500' }}>Variant</label>
          <select 
            value={inputVariant} 
            onChange={(e) => setInputVariant(e.target.value as 'default' | 'outlined' | 'filled')}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '0.85rem'
            }}
          >
            <option value="default">Default</option>
            <option value="outlined">Outlined</option>
            <option value="filled">Filled</option>
          </select>
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <input 
            type="checkbox" 
            checked={isDisabled} 
            onChange={(e) => setIsDisabled(e.target.checked)}
          />
          Disabled
        </label>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <input 
            type="checkbox" 
            checked={hasError} 
            onChange={(e) => setHasError(e.target.checked)}
          />
          Error State
        </label>
      </div>
      
      {inputValue && (
        <div style={{
          padding: '12px',
          backgroundColor: '#f9fafb',
          borderRadius: '4px',
          border: '1px solid #e5e7eb',
          fontSize: '0.85rem'
        }}>
          <p style={{ margin: '0 0 4px 0', fontWeight: '500' }}>Current Value:</p>
          <p style={{ margin: 0, wordBreak: 'break-all' }}>{inputValue}</p>
          <p style={{ margin: '8px 0 0 0', color: '#6b7280' }}>Characters: {inputValue.length}</p>
        </div>
      )}
    </div>
  );
};
InteractiveShowcase.storyName = 'Interactive Showcase';
InteractiveShowcase.parameters = {
  docs: {
    description: {
      story: 'Customize and experiment with different input properties'
    }
  },
  layout: 'padded'
};

// Contextual Examples
export const SimpleForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formErrors, setFormErrors] = useState<{name?: string; email?: string; password?: string}>({});
  
  const validateForm = () => {
    const errors: {name?: string; email?: string; password?: string} = {};
    
    if (!name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      errors.email = 'Invalid email address';
    }
    
    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form submitted successfully:', { name, email, password });
      // In a real application, you would handle form submission here
    }
  };
  
  return (
    <form 
      onSubmit={handleSubmit}
      style={{
        padding: '24px',
        maxWidth: '400px',
        margin: '0 auto',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}
    >
      <h3 style={{ margin: '0 0 20px 0' }}>Create Account</h3>
      
      <div style={{ marginBottom: '16px' }}>
        <label style={{
          display: 'block',
          marginBottom: '4px',
          fontWeight: '500',
          fontSize: '0.9rem'
        }}>
          Full Name *
        </label>
        <Input
          placeholder="Enter your full name"
          type="text"
          size="md"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!!formErrors.name}
        />
        {formErrors.name && (
          <p style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: '4px' }}>
            {formErrors.name}
          </p>
        )}
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <label style={{
          display: 'block',
          marginBottom: '4px',
          fontWeight: '500',
          fontSize: '0.9rem'
        }}>
          Email Address *
        </label>
        <Input
          placeholder="Enter your email"
          type="email"
          size="md"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={!!formErrors.email}
        />
        {formErrors.email && (
          <p style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: '4px' }}>
            {formErrors.email}
          </p>
        )}
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{
          display: 'block',
          marginBottom: '4px',
          fontWeight: '500',
          fontSize: '0.9rem'
        }}>
          Password *
        </label>
        <Input
          placeholder="Create a password"
          type="password"
          size="md"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!formErrors.password}
        />
        {formErrors.password && (
          <p style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: '4px' }}>
            {formErrors.password}
          </p>
        )}
      </div>
      
      <button 
        type="submit"
        style={{
          width: '100%',
          padding: '10px 16px',
          backgroundColor: '#3b82f6',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          fontSize: '1rem',
          fontWeight: '500',
          cursor: 'pointer',
          transition: 'background-color 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
      >
        Create Account
      </button>
    </form>
  );
};
SimpleForm.storyName = 'Simple Form';
SimpleForm.parameters = {
  docs: {
    description: {
      story: 'Inputs used in a simple form with validation'
    }
  },
  layout: 'padded'
};

// Search Bar Example
export const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div style={{
      padding: '16px',
      maxWidth: '500px',
      margin: '0 auto',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        display: 'flex',
        gap: '8px',
        alignItems: 'stretch'
      }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Input
            placeholder="Search for anything..."
            type="search"
            size="md"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingRight: '40px' }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '50%'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
        <button
          style={{
            padding: '0 16px',
            backgroundColor: '#10b981',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#059669'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
        >
          Search
        </button>
      </div>
      
      {searchQuery && (
        <div style={{
          marginTop: '12px',
          padding: '12px',
          backgroundColor: '#f9fafb',
          borderRadius: '4px',
          border: '1px solid #e5e7eb'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            Searching for: <strong>{searchQuery}</strong>
          </p>
        </div>
      )}
    </div>
  );
};
SearchBar.storyName = 'Search Bar';
SearchBar.parameters = {
  docs: {
    description: {
      story: 'A functional search bar with clear button'
    }
  },
  layout: 'padded'
};