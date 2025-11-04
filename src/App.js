import React, { useState, useEffect } from 'react';
import { fetchContacts, addContact, updateContact, deleteContact } from './api';
import './styles.css';

function App() {
  // 联系人状态
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // 表单状态
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(true);

  // 获取联系人列表
  const loadContacts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchContacts();
      setContacts(data);
    } catch (err) {
      setError('加载联系人失败，请稍后重试');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载
  useEffect(() => {
    loadContacts();
  }, []);

  // 处理表单输入变化
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 重置表单
  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: ''
    });
    setIsEditing(false);
    setCurrentId(null);
    setShowAddForm(false);
  };

  // 处理添加联系人
  const handleAddContact = async (e) => {
    e.preventDefault();
    
    // 验证表单
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('姓名和电话是必填项');
      return;
    }
    
    try {
      await addContact(formData);
      await loadContacts(); // 重新加载联系人列表
      resetForm();
    } catch (err) {
      setError('添加联系人失败');
      console.error(err);
    }
  };

  // 处理编辑联系人
  const handleEditContact = (contact) => {
    setFormData({
      name: contact.name,
      phone: contact.phone,
      email: contact.email || '',
      address: contact.address || ''
    });
    setIsEditing(true);
    setCurrentId(contact.id);
    setShowAddForm(true);
  };

  // 处理更新联系人
  const handleUpdateContact = async (e) => {
    e.preventDefault();
    
    // 验证表单
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('姓名和电话是必填项');
      return;
    }
    
    try {
      await updateContact(currentId, formData);
      await loadContacts(); // 重新加载联系人列表
      resetForm();
    } catch (err) {
      setError('更新联系人失败');
      console.error(err);
    }
  };

  // 处理删除联系人
  const handleDeleteContact = async (id) => {
    if (window.confirm('确定要删除这个联系人吗？')) {
      try {
        await deleteContact(id);
        await loadContacts(); // 重新加载联系人列表
      } catch (err) {
        setError('删除联系人失败');
        console.error(err);
      }
    }
  };

  return (
    <div className="app" data-testid="app-container">
      <header className="app-header">
        <h1>通讯录应用</h1>
        <button 
          className="add-contact-btn" 
          onClick={() => {
            console.log('添加联系人按钮被点击');
            setShowAddForm(!showAddForm);
            if (!showAddForm) {
              resetForm();
            }
          }}
        >
          {showAddForm ? '取消' : '添加联系人'}
        </button>
      </header>
      
      {error && (
        <div className="error-message" data-testid="error-message">
          {error}
          <button onClick={() => setError('')}>×</button>
        </div>
      )}
      
      {/* 添加/编辑表单 */}
      {showAddForm && (
        <form 
          className="contact-form" 
          onSubmit={isEditing ? handleUpdateContact : handleAddContact}
          data-testid="contact-form"
        >
          <h2>{isEditing ? '编辑联系人' : '添加联系人'}</h2>
          
          <div className="form-group">
            <label htmlFor="name">姓名 *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="请输入姓名"
              required
              data-testid="name-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">电话 *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="请输入电话"
              required
              data-testid="phone-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">邮箱</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="请输入邮箱（选填）"
              data-testid="email-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="address">地址</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="请输入地址（选填）"
              rows="3"
              data-testid="address-input"
            ></textarea>
          </div>
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="submit-btn"
              data-testid="submit-button"
            >
              {isEditing ? '更新' : '添加'}
            </button>
            <button 
              type="button" 
              className="cancel-btn" 
              onClick={resetForm}
              data-testid="cancel-button"
            >
              取消
            </button>
          </div>
        </form>
      )}
      
      {/* 联系人列表 */}
      <div className="contacts-section">
        <h2>联系人列表</h2>
        
        {loading ? (
          <div className="loading" data-testid="loading">
            加载中...
          </div>
        ) : contacts.length === 0 ? (
          <div className="empty-state" data-testid="empty-state">
            暂无联系人，请添加
          </div>
        ) : (
          <div className="contacts-grid" data-testid="contacts-grid">
            {contacts.map(contact => (
              <div 
                key={contact.id} 
                className="contact-card"
                data-testid={`contact-card-${contact.id}`}
              >
                <div className="contact-header">
                  <h3>{contact.name}</h3>
                  <div className="contact-actions">
                    <button 
                      className="edit-btn" 
                      onClick={() => handleEditContact(contact)}
                      data-testid={`edit-button-${contact.id}`}
                    >
                      编辑
                    </button>
                    <button 
                      className="delete-btn" 
                      onClick={() => handleDeleteContact(contact.id)}
                      data-testid={`delete-button-${contact.id}`}
                    >
                      删除
                    </button>
                  </div>
                </div>
                <div className="contact-info">
                  <p><strong>电话：</strong>{contact.phone}</p>
                  {contact.email && <p><strong>邮箱：</strong>{contact.email}</p>}
                  {contact.address && <p><strong>地址：</strong>{contact.address}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;