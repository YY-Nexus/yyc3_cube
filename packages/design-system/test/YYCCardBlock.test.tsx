import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import YYCCardBlock from '../src/components/YYCCardBlock';

describe('YYCCardBlock 集成测试', () => {
  // 基本渲染测试
  it('should render YYCCardBlock with default props', () => {
    render(<YYCCardBlock />);
    expect(screen.getByText('言语云立方')).toBeInTheDocument();
    expect(screen.getByText('以言语驱动服务，以语言连接需求')).toBeInTheDocument();
    expect(screen.getByText('了解更多')).toBeInTheDocument();
  });

  // 自定义属性测试
  it('should render YYCCardBlock with custom props', () => {
    render(
      <YYCCardBlock
        title="自定义标题"
        content="自定义内容"
        buttonText="自定义按钮"
      />
    );
    expect(screen.getByText('自定义标题')).toBeInTheDocument();
    expect(screen.getByText('自定义内容')).toBeInTheDocument();
    expect(screen.getByText('自定义按钮')).toBeInTheDocument();
  });

  // 变体测试
  it('should render YYCCardBlock with outlined variant', () => {
    render(<YYCCardBlock variant="outlined" />);
    const cardElement = screen.getByText('言语云立方').closest('.yyc-card-outlined');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render YYCCardBlock with filled variant', () => {
    render(<YYCCardBlock variant="filled" />);
    const cardElement = screen.getByText('言语云立方').closest('.yyc-card-filled');
    expect(cardElement).toBeInTheDocument();
  });

  // Logo显示控制测试
  it('should render YYCCardBlock without Logo', () => {
    render(<YYCCardBlock showLogo={false} />);
    const logoElement = screen.queryByText(/YYC|言语云|YYCloud/);
    expect(logoElement).not.toBeInTheDocument();
  });

  // Logo变体测试
  it('should render YYCCardBlock with icon logo variant', () => {
    render(<YYCCardBlock logoVariant="icon" />);
    expect(screen.getByText('YYC')).toBeInTheDocument();
  });

  it('should render YYCCardBlock with short-en logo variant', () => {
    render(<YYCCardBlock logoVariant="short-en" />);
    expect(screen.getByText('YYCloud')).toBeInTheDocument();
  });

  // 事件交互测试
  it('should trigger onClick event when button is clicked', () => {
    const handleClick = vi.fn();
    render(<YYCCardBlock onClick={handleClick} />);
    const button = screen.getByText('了解更多');
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // 自定义类名测试
  it('should apply custom className', () => {
    render(<YYCCardBlock className="custom-card-block" />);
    const cardElement = screen.getByText('言语云立方').closest('.custom-card-block');
    expect(cardElement).toBeInTheDocument();
  });

  // 条件渲染测试
  it('should render correctly with all props combination', () => {
    render(
      <YYCCardBlock
        title="综合测试"
        content="测试多种属性组合"
        buttonText="点击测试"
        variant="outlined"
        showLogo={true}
        logoVariant="icon"
      />
    );
    expect(screen.getByText('综合测试')).toBeInTheDocument();
    expect(screen.getByText('测试多种属性组合')).toBeInTheDocument();
    expect(screen.getByText('点击测试')).toBeInTheDocument();
    expect(screen.getByText('YYC')).toBeInTheDocument();
    const cardElement = screen.getByText('综合测试').closest('.yyc-card-outlined');
    expect(cardElement).toBeInTheDocument();
  });
});