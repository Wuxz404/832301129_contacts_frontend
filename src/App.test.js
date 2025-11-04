import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App组件的单元测试', () => {
  test('初始渲染时正确显示所有元素', () => {
    render(<App />);
    
    // 测试标题是否正确显示
    expect(screen.getByText('React测试应用')).toBeInTheDocument();
    
    // 测试计数器部分
    expect(screen.getByText('计数器')).toBeInTheDocument();
    expect(screen.getByText('当前计数: 0')).toBeInTheDocument();
    expect(screen.getByTestId('increment-button')).toBeInTheDocument();
    
    // 测试待办事项部分
    expect(screen.getByText('待办事项')).toBeInTheDocument();
    expect(screen.getByTestId('todo-input')).toBeInTheDocument();
    expect(screen.getByTestId('add-button')).toBeInTheDocument();
  });

  test('计数器增加功能正常工作', () => {
    render(<App />);
    
    const incrementButton = screen.getByTestId('increment-button');
    
    // 点击一次增加按钮
    fireEvent.click(incrementButton);
    expect(screen.getByText('当前计数: 1')).toBeInTheDocument();
    
    // 再次点击增加按钮
    fireEvent.click(incrementButton);
    expect(screen.getByText('当前计数: 2')).toBeInTheDocument();
  });

  test('待办事项添加功能正常工作', () => {
    render(<App />);
    
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-button');
    
    // 添加第一个待办事项
    fireEvent.change(input, { target: { value: '学习React' } });
    fireEvent.click(addButton);
    
    // 验证待办事项是否添加成功
    expect(screen.getByText('学习React')).toBeInTheDocument();
    expect(screen.getByTestId('todo-item-0')).toBeInTheDocument();
    
    // 添加第二个待办事项
    fireEvent.change(input, { target: { value: '编写测试用例' } });
    fireEvent.click(addButton);
    
    // 验证两个待办事项都存在
    expect(screen.getByText('学习React')).toBeInTheDocument();
    expect(screen.getByText('编写测试用例')).toBeInTheDocument();
  });

  test('待办事项删除功能正常工作', () => {
    render(<App />);
    
    const input = screen.getByTestId('todo-input');
    const addButton = screen.getByTestId('add-button');
    
    // 添加两个待办事项
    fireEvent.change(input, { target: { value: '项目1' } });
    fireEvent.click(addButton);
    fireEvent.change(input, { target: { value: '项目2' } });
    fireEvent.click(addButton);
    
    // 删除第一个待办事项
    const removeButton0 = screen.getByTestId('remove-button-0');
    fireEvent.click(removeButton0);
    
    // 验证第一个待办事项已删除
    expect(screen.queryByText('项目1')).not.toBeInTheDocument();
    expect(screen.getByText('项目2')).toBeInTheDocument();
    
    // 删除剩下的待办事项
    const removeButton = screen.getByTestId('remove-button-0');
    fireEvent.click(removeButton);
    
    // 验证所有待办事项都已删除
    expect(screen.queryByText('项目2')).not.toBeInTheDocument();
  });

  test('不允许添加空的待办事项', () => {
    render(<App />);
    
    const addButton = screen.getByTestId('add-button');
    
    // 尝试添加空的待办事项
    fireEvent.click(addButton);
    
    // 验证没有添加任何待办事项
    expect(screen.queryByTestId('todo-item-0')).not.toBeInTheDocument();
  });

  test('使用回车键添加待办事项', () => {
    render(<App />);
    
    const input = screen.getByTestId('todo-input');
    
    // 使用回车键添加待办事项
    fireEvent.change(input, { target: { value: '测试回车键' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    
    // 验证待办事项是否添加成功
    expect(screen.getByText('测试回车键')).toBeInTheDocument();
  });
});