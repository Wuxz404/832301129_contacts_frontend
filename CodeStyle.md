# 前端代码风格规范

## JavaScript/React 代码规范

### 命名规范

- **组件名称**：使用PascalCase（大驼峰命名法），如 `ContactCard`
- **函数和变量**：使用camelCase（小驼峰命名法），如 `handleAddContact`, `userName`
- **常量**：使用全大写加下划线，如 `MAX_LENGTH`
- **文件名**：组件文件使用PascalCase，普通文件使用camelCase

### 缩进和格式

- 使用2个空格进行缩进
- 行尾不添加分号（可选，但团队需保持一致）
- 单行最大长度为100个字符
- 使用空行分隔逻辑相关的代码块

### React组件规范

- 使用函数式组件和React Hooks
- 组件结构清晰，职责单一
- 遵循以下顺序组织组件代码：
  1. 导入语句
  2. 常量定义
  3. 组件函数声明
  4. 状态定义 (useState)
  5. 副作用和其他Hooks
  6. 事件处理函数
  7. 组件渲染 (return)

### 代码示例

```jsx
// 正确的组件结构示例
import React, { useState, useEffect } from 'react';
import './styles.css';

function ContactForm({ onSubmit, initialData = {} }) {
  // 状态定义
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    phone: initialData.phone || '',
    email: initialData.email || '',
    address: initialData.address || ''
  });

  // 事件处理函数
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // 验证逻辑
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('姓名和电话为必填项');
      return;
    }
    onSubmit(formData);
  };

  // 组件渲染
  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">姓名</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
      </div>
      {/* 其他表单字段 */}
      <button type="submit">保存</button>
    </form>
  );
}

export default ContactForm;
```

## CSS 代码规范

### 命名约定

- 使用BEM (Block, Element, Modifier) 命名约定
- 示例：`contact-card__header`, `button--primary`

### 样式组织

- 遵循以下顺序组织CSS规则：
  1. 布局属性（position, float, display等）
  2. 盒模型属性（margin, padding, width, height等）
  3. 视觉属性（color, background, border等）
  4. 字体和文本属性
  5. 其他属性（transition, animation等）

### CSS示例

```css
/* 正确的CSS组织示例 */
.contact-card {
  /* 布局属性 */
  display: flex;
  flex-direction: column;
  /* 盒模型属性 */
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  /* 视觉属性 */
  background-color: #fff;
  border: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  /* 其他属性 */
  transition: box-shadow 0.3s ease;
}

.contact-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.contact-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.contact-card__title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}
```

## 代码注释

- 为复杂逻辑添加注释说明
- 组件、函数和重要变量添加JSDoc注释
- 注释应该简洁明了，解释"为什么做"而不仅仅是"做了什么"

### 注释示例

```jsx
/**
 * 处理添加联系人的函数
 * @param {Event} e - 表单提交事件
 */
const handleAddContact = async (e) => {
  e.preventDefault();
  
  // 验证表单 - 姓名和电话为必填项
  if (!formData.name.trim() || !formData.phone.trim()) {
    setError('姓名和电话是必填项');
    return;
  }
  
  try {
    await addContact(formData);
    await loadContacts(); // 重新加载联系人列表以更新UI
    resetForm();
  } catch (err) {
    setError('添加联系人失败');
    console.error(err);
  }
};
```

## 最佳实践

- 使用函数式组件和React Hooks
- 使用ES6+特性（箭头函数、解构赋值、模板字符串等）
- 避免在render函数中创建新函数
- 使用React.memo优化性能
- 组件拆分要合理，遵循单一职责原则
- 合理使用状态管理，避免状态提升过高
- 使用CSS变量管理主题和通用样式值