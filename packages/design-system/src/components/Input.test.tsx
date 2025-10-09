import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from './Input';

describe('Input组件测试', () => {
  test('渲染基本Input组件', () => {
    const onChangeMock = jest.fn();
    render(<Input value="测试值" onChange={onChangeMock} />);
    const inputElement = screen.getByDisplayValue('测试值');
    expect(inputElement).toBeInTheDocument();
  });

  test('Input组件显示占位符文本', () => {
    const onChangeMock = jest.fn();
    render(
      <Input 
        value="" 
        onChange={onChangeMock} 
        placeholder="请输入内容" 
      />
    );
    const inputElement = screen.getByPlaceholderText('请输入内容');
    expect(inputElement).toBeInTheDocument();
  });

  test('Input组件值变化触发onChange事件', () => {
    const onChangeMock = jest.fn();
    render(<Input value="初始值" onChange={onChangeMock} />);
    const inputElement = screen.getByDisplayValue('初始值');
    fireEvent.change(inputElement, { target: { value: '新值' } });
    expect(onChangeMock).toHaveBeenCalledTimes(1);
  });

  test('禁用状态的Input组件', () => {
    const onChangeMock = jest.fn();
    render(
      <Input 
        value="禁用" 
        onChange={onChangeMock} 
        disabled 
      />
    );
    const inputElement = screen.getByDisplayValue('禁用') as HTMLInputElement;
    expect(inputElement).toBeDisabled();
  });

  test('禁用状态的Input组件不触发onChange事件', () => {
    const onChangeMock = jest.fn();
    render(
      <Input 
        value="禁用" 
        onChange={onChangeMock} 
        disabled 
      />
    );
    const inputElement = screen.getByDisplayValue('禁用') as HTMLInputElement;
    fireEvent.change(inputElement, { target: { value: '新值' } });
    expect(onChangeMock).not.toHaveBeenCalled();
  });

  test('错误状态的Input组件', () => {
    const onChangeMock = jest.fn();
    render(
      <Input 
        value="错误" 
        onChange={onChangeMock} 
        error 
      />
    );
    const inputElement = screen.getByDisplayValue('错误');
    expect(inputElement).toBeInTheDocument();
  });

  test('Input组件可以同时设置多个状态', () => {
    const onChangeMock = jest.fn();
    render(
      <Input 
        value="测试" 
        onChange={onChangeMock} 
        placeholder="请输入" 
        error 
      />
    );
    const inputElement = screen.getByDisplayValue('测试');
    expect(inputElement).toBeInTheDocument();
  });
});