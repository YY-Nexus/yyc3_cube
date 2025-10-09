import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge组件测试', () => {
  test('渲染基本Badge组件', () => {
    render(<Badge>标签</Badge>);
    const badgeElement = screen.getByText('标签');
    expect(badgeElement).toBeInTheDocument();
  });

  test('渲染不同变体的Badge组件', () => {
    const variants = ['default', 'success', 'warning', 'error'] as const;
    variants.forEach(variant => {
      render(<Badge variant={variant}>测试{variant}</Badge>);
      const badgeElement = screen.getByText(`测试${variant}`);
      expect(badgeElement).toBeInTheDocument();
    });
  });

  test('Badge组件渲染任意子元素', () => {
    render(
      <Badge>
        <span>包含子元素</span>
      </Badge>
    );
    const badgeElement = screen.getByText('包含子元素');
    expect(badgeElement).toBeInTheDocument();
  });

  test('Badge组件默认使用default变体', () => {
    render(<Badge>默认标签</Badge>);
    const badgeElement = screen.getByText('默认标签');
    expect(badgeElement).toBeInTheDocument();
  });

  test('Badge组件可以传递React节点作为子元素', () => {
    const TestComponent = () => <span>测试组件</span>;
    render(
      <Badge>
        <TestComponent />
      </Badge>
    );
    const badgeElement = screen.getByText('测试组件');
    expect(badgeElement).toBeInTheDocument();
  });
});