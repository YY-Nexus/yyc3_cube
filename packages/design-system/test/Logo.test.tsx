import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Logo from '../src/components/Logo';

describe('Logo 组件测试', () => {
  // 渲染测试
  it('should render default Logo component', () => {
    render(<Logo />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement).toBeInTheDocument();
  });

  // 变体测试
  it('should render icon variant Logo', () => {
    render(<Logo variant="icon" />);
    const logoElement = screen.getByText(/YYC/);
    expect(logoElement).toBeInTheDocument();
  });

  it('should render short Chinese variant Logo', () => {
    render(<Logo variant="short" />);
    const logoElement = screen.getByText(/言语云/);
    expect(logoElement).toBeInTheDocument();
  });

  it('should render short English variant Logo', () => {
    render(<Logo variant="short-en" />);
    const logoElement = screen.getByText(/YYCloud/);
    expect(logoElement).toBeInTheDocument();
  });

  // 尺寸测试
  it('should render small size Logo', () => {
    render(<Logo size="small" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-small')).not.toBeNull();
  });

  it('should render large size Logo', () => {
    render(<Logo size="large" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-large')).not.toBeNull();
  });

  it('should render xlarge size Logo', () => {
    render(<Logo size="xlarge" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-xlarge')).not.toBeNull();
  });

  // 颜色变体测试
  it('should render primary color Logo', () => {
    render(<Logo color="primary" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-primary')).not.toBeNull();
  });

  it('should render secondary color Logo', () => {
    render(<Logo color="secondary" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-secondary')).not.toBeNull();
  });

  it('should render accent color Logo', () => {
    render(<Logo color="accent" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-accent')).not.toBeNull();
  });

  it('should render white color Logo', () => {
    render(<Logo color="white" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-white')).not.toBeNull();
  });

  it('should render black color Logo', () => {
    render(<Logo color="black" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.yyc-logo-black')).not.toBeNull();
  });

  // 标语测试
  it('should render Logo with tagline', () => {
    render(<Logo withTagline />);
    const taglineElement = screen.getByText(/万象归元于云枢丨深栈智启新纪元/);
    expect(taglineElement).toBeInTheDocument();
  });

  // 自定义类名测试
  it('should apply custom className', () => {
    render(<Logo className="custom-logo" />);
    const logoElement = screen.getByText(/言语云立方/);
    expect(logoElement.closest('.custom-logo')).not.toBeNull();
  });
});