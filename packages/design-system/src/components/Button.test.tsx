import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button组件测试', () => {
  test('渲染基本Button组件', () => {
    render(<Button>测试按钮</Button>);
    const buttonElement = screen.getByText('测试按钮');
    expect(buttonElement).toBeInTheDocument();
  });

  test('渲染不同变体的Button组件', () => {
    const variants = ['primary', 'secondary', 'accent', 'ghost', 'link'] as const;
    variants.forEach(variant => {
      render(<Button variant={variant}>测试{variant}</Button>);
      const buttonElement = screen.getByText(`测试${variant}`);
      expect(buttonElement).toBeInTheDocument();
    });
  });

  test('渲染不同尺寸的Button组件', () => {
    const sizes = ['small', 'medium', 'large', 'xlarge'] as const;
    sizes.forEach(size => {
      render(<Button size={size}>测试{size}</Button>);
      const buttonElement = screen.getByText(`测试${size}`);
      expect(buttonElement).toBeInTheDocument();
    });
  });

  test('渲染不同形状的Button组件', () => {
    const shapes = ['default', 'rounded', 'pill', 'square'] as const;
    shapes.forEach(shape => {
      render(<Button shape={shape}>测试{shape}</Button>);
      const buttonElement = screen.getByText(`测试${shape}`);
      expect(buttonElement).toBeInTheDocument();
    });
  });

  test('禁用状态的Button组件', () => {
    render(<Button disabled>禁用按钮</Button>);
    const buttonElement = screen.getByText('禁用按钮') as HTMLButtonElement;
    expect(buttonElement).toBeDisabled();
  });

  test('点击Button组件触发onClick事件', () => {
    const onClickMock = jest.fn();
    render(<Button onClick={onClickMock}>点击按钮</Button>);
    const buttonElement = screen.getByText('点击按钮');
    fireEvent.click(buttonElement);
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  test('禁用状态的Button组件不触发onClick事件', () => {
    const onClickMock = jest.fn();
    render(<Button disabled onClick={onClickMock}>禁用按钮</Button>);
    const buttonElement = screen.getByText('禁用按钮') as HTMLButtonElement;
    fireEvent.click(buttonElement);
    expect(onClickMock).not.toHaveBeenCalled();
  });

  test('Button组件传递额外属性', () => {
    render(<Button id="test-button" data-testid="test-button">测试按钮</Button>);
    const buttonElement = screen.getByTestId('test-button');
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement.id).toBe('test-button');
  });
});