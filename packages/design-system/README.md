# YYC Cube Design System

A comprehensive, accessible, and customizable design system for the YYC Cube project, providing a consistent set of UI components and design guidelines.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Available Components](#available-components)
- [Design Tokens](#design-tokens)
- [Documentation](#documentation)
  - [Storybook](#storybook)
  - [API Documentation](#api-documentation)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

## Installation

```bash
# Using npm
npm install @yyc-cube/design-system

# Using yarn
yarn add @yyc-cube/design-system

# Using pnpm
pnpm add @yyc-cube/design-system
```

## Usage

Import the components you need in your React application:

```tsx
import React from 'react';
import { Button, Input, Card } from '@yyc-cube/design-system';

const MyComponent = () => {
  return (
    <div>
      <Card>
        <h2>Welcome to YYC Cube</h2>
        <Input placeholder="Enter your name" />
        <Button variant="primary">Submit</Button>
      </Card>
    </div>
  );
};

export default MyComponent;
```

## Available Components

- **Button**: Interactive button elements with various styles and states
- **Badge**: Small numeric value or status indicator
- **Input**: Text input fields with validation and error handling
- **Logo**: YYC Cube brand logo in various formats
- **Card**: Container for grouping related content
- **YYCCardBlock**: Enhanced card component with additional features

## Design Tokens

The design system provides a set of design tokens that can be imported and used directly:

```tsx
import { colors, spacing, borderRadius } from '@yyc-cube/design-system';

const MyStyledComponent = () => {
  return (
    <div 
      style={{
        backgroundColor: colors.primary,
        padding: spacing.md,
        borderRadius: borderRadius.sm
      }}
    >
      Styled with design tokens
    </div>
  );
};
```

## Documentation

### Storybook

Explore components and their variants with live examples:

```bash
# Start Storybook development server
npm run storybook

# Build Storybook for production
npm run build-storybook
```

### API Documentation

The design system includes comprehensive API documentation generated with TypeDoc:

```bash
# Generate API documentation
npm run doc

# Generate and watch for changes
npm run doc:watch
```

The documentation will be available in the `docs/api` directory.

## Development

To contribute to the design system or modify components locally:

1. Clone the repository
2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
# Watch for changes and rebuild
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

4. Build the package

```bash
npm run build
```

## Contributing

We welcome contributions to the YYC Cube Design System! To contribute:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Ensure the tests pass
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

© 2024 YYC Cube. All rights reserved.