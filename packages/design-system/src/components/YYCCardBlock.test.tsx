import { render, screen, fireEvent } from '@testing-library/react';
import YYCCardBlock from './YYCCardBlock';
import Card from './Card';
import Button from './Button';
import Logo from './Logo';

// Mock 子组件
jest.mock('./Card', () => {
  const MockCard = jest.fn(({ children, ...props }) => {
    return (
      <div data-testid="mock-card" {...props}>
        {children}
      </div>
    );
  });
  
  // 为 MockCard 添加 Header, Body, Footer 属性
  (MockCard as any).Header = jest.fn(({ children, ...props }) => (
    <div data-testid="mock-card-header" {...props}>
      {children}
    </div>
  ));
  
  (MockCard as any).Body = jest.fn(({ children, ...props }) => (
    <div data-testid="mock-card-body" {...props}>
      {children}
    </div>
  ));
  
  (MockCard as any).Footer = jest.fn(({ children, ...props }) => (
    <div data-testid="mock-card-footer" {...props}>
      {children}
    </div>
  ));
  
  return MockCard;
});

jest.mock('./Button', () => {
  return jest.fn(({ children, ...props }) => (
    <button data-testid="mock-button" {...props}>
      {children}
    </button>
  ));
});

jest.mock('./Logo', () => {
  return jest.fn(({ ...props }) => (
    <div data-testid="mock-logo" {...props}>
      Logo
    </div>
  ));
});

describe('YYCCardBlock组件测试', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('渲染默认 YYCCardBlock', () => {
    render(<YYCCardBlock />);
    
    // 验证组件渲染
    expect(screen.getByTestId('mock-card')).toBeInTheDocument();
    expect(screen.getByTestId('mock-card-header')).toBeInTheDocument();
    expect(screen.getByTestId('mock-card-body')).toBeInTheDocument();
    expect(screen.getByTestId('mock-card-footer')).toBeInTheDocument();
    
    // 验证默认内容
    expect(screen.getByText('言语云立方')).toBeInTheDocument();
    expect(screen.getByText('以言语驱动服务，以语言连接需求')).toBeInTheDocument();
    expect(screen.getByText('了解更多')).toBeInTheDocument();
    
    // 验证 Logo 渲染
    expect(screen.getByTestId('mock-logo')).toBeInTheDocument();
  });

  test('使用自定义内容渲染 YYCCardBlock', () => {
    const customTitle = '自定义标题';
    const customContent = '自定义内容';
    const customButtonText = '自定义按钮';
    
    render(
      <YYCCardBlock
        title={customTitle}
        content={customContent}
        buttonText={customButtonText}
      />
    );
    
    expect(screen.getByText(customTitle)).toBeInTheDocument();
    expect(screen.getByText(customContent)).toBeInTheDocument();
    expect(screen.getByText(customButtonText)).toBeInTheDocument();
  });

  test('测试不同的 Card variant', () => {
    const variants = ['elevated', 'outlined', 'filled'] as const;
    
    variants.forEach(variant => {
      jest.clearAllMocks();
      render(<YYCCardBlock variant={variant} />);
      expect(Card).toHaveBeenCalledWith(
        expect.objectContaining({ variant }),
        expect.anything()
      );
    });
  });

  test('不显示 Logo', () => {
    render(<YYCCardBlock showLogo={false} />);
    
    expect(screen.queryByTestId('mock-logo')).not.toBeInTheDocument();
  });

  test('显示 Logo 和 Tagline', () => {
    render(<YYCCardBlock showLogo={true} showTagline={true} />);
    
    expect(screen.getByTestId('mock-logo')).toBeInTheDocument();
    expect(Logo).toHaveBeenCalledWith(
      expect.objectContaining({ withTagline: true }),
      expect.anything()
    );
  });

  test('测试不同的 Logo variant', () => {
    const logoVariants = ['icon', 'short', 'short-en', 'full'] as const;
    
    logoVariants.forEach(variant => {
      jest.clearAllMocks();
      render(<YYCCardBlock logoVariant={variant} />);
      expect(Logo).toHaveBeenCalledWith(
        expect.objectContaining({ variant }),
        expect.anything()
      );
    });
  });

  test('点击按钮触发 onClick 事件', () => {
    const onClickMock = jest.fn();
    
    render(<YYCCardBlock onClick={onClickMock} />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  test('应用自定义 className', () => {
    const customClass = 'custom-test-class';
    
    render(<YYCCardBlock className={customClass} />);
    
    expect(Card).toHaveBeenCalledWith(
      expect.objectContaining({
        className: expect.stringContaining(customClass)
      }),
      expect.anything()
    );
  });

  test('Card 组件应用 yyc-card-block className', () => {
    render(<YYCCardBlock />);
    
    expect(Card).toHaveBeenCalledWith(
      expect.objectContaining({
        className: expect.stringContaining('yyc-card-block')
      }),
      expect.anything()
    );
  });

  test('组件结构完整性', () => {
    render(<YYCCardBlock />);
    
    // 验证组件层次结构
    screen.getByTestId('mock-card');
    const header = screen.getByTestId('mock-card-header');
    const body = screen.getByTestId('mock-card-body');
    const footer = screen.getByTestId('mock-card-footer');
    
    expect(header).toBeInTheDocument();
    expect(body).toBeInTheDocument();
    expect(footer).toBeInTheDocument();
  });

  test('按钮组件正确接收属性', () => {
    const buttonText = '测试按钮';
    const onClick = jest.fn();
    
    render(
      <YYCCardBlock
        buttonText={buttonText}
        onClick={onClick}
      />
    );
    
    expect(Button).toHaveBeenCalledWith(
      expect.objectContaining({
        variant: 'primary',
        size: 'medium',
        onClick,
        children: buttonText
      }),
      expect.anything()
    );
  });

  test('Logo 组件正确接收属性', () => {
    render(
      <YYCCardBlock
        logoVariant="icon"
        showTagline={true}
      />
    );
    
    expect(Logo).toHaveBeenCalledWith(
      expect.objectContaining({
        variant: 'icon',
        size: 'medium',
        withTagline: true
      }),
      expect.anything()
    );
  });
});