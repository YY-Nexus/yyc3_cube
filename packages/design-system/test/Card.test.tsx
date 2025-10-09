import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../src/components/Card';

describe('Card 组件测试', () => {
  // 渲染测试
  it('should render default Card component', () => {
    render(
      <Card>
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card');
    expect(cardElement).toBeInTheDocument();
  });

  // 变体测试
  it('should render elevated variant Card', () => {
    render(
      <Card variant="elevated">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-elevated');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render outlined variant Card', () => {
    render(
      <Card variant="outlined">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-outlined');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render filled variant Card', () => {
    render(
      <Card variant="filled">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-filled');
    expect(cardElement).toBeInTheDocument();
  });

  // 内边距变体测试
  it('should render Card with small padding', () => {
    render(
      <Card padding="small">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-padding-small');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render Card with large padding', () => {
    render(
      <Card padding="large">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-padding-large');
    expect(cardElement).toBeInTheDocument();
  });

  // 圆角变体测试
  it('should render Card with small rounded', () => {
    render(
      <Card rounded="small">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-rounded-small');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render Card with large rounded', () => {
    render(
      <Card rounded="large">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-rounded-large');
    expect(cardElement).toBeInTheDocument();
  });

  // 阴影变体测试
  it('should render Card with small shadow', () => {
    render(
      <Card shadow="small">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-shadow-small');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render Card with large shadow', () => {
    render(
      <Card shadow="large">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.yyc-card-shadow-large');
    expect(cardElement).toBeInTheDocument();
  });

  // 子组件测试
  it('should render Card with Header, Body and Footer', () => {
    render(
      <Card>
        <Card.Header>Card Header</Card.Header>
        <Card.Body>Card Body</Card.Body>
        <Card.Footer>Card Footer</Card.Footer>
      </Card>
    );
    expect(screen.getByText('Card Header').closest('.yyc-card-header')).toBeInTheDocument();
    expect(screen.getByText('Card Body').closest('.yyc-card-body')).toBeInTheDocument();
    expect(screen.getByText('Card Footer').closest('.yyc-card-footer')).toBeInTheDocument();
  });

  // 自定义类名测试
  it('should apply custom className', () => {
    render(
      <Card className="custom-card">
        <Card.Body>Test Content</Card.Body>
      </Card>
    );
    const cardElement = screen.getByText('Test Content').closest('.custom-card');
    expect(cardElement).toBeInTheDocument();
  });
});