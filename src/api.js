// 使用原生fetch API

const API_BASE_URL = '/api';

// 基础fetch函数
const fetchData = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // 对于DELETE请求，可能没有响应体
    if (options.method === 'DELETE') {
      return { success: true };
    }
    
    return await response.json();
  } catch (error) {
    console.error('API请求失败:', error);
    throw error;
  }
};

// 获取所有联系人
export const fetchContacts = async () => {
  return fetchData(`${API_BASE_URL}/contacts`);
};

// 根据ID获取单个联系人
export const fetchContactById = async (id) => {
  return fetchData(`${API_BASE_URL}/contacts/${id}`);
};

// 添加联系人
export const addContact = async (contact) => {
  return fetchData(`${API_BASE_URL}/contacts`, {
    method: 'POST',
    body: JSON.stringify(contact)
  });
};

// 更新联系人
export const updateContact = async (id, contact) => {
  return fetchData(`${API_BASE_URL}/contacts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(contact)
  });
};

// 删除联系人
export const deleteContact = async (id) => {
  return fetchData(`${API_BASE_URL}/contacts/${id}`, {
    method: 'DELETE'
  });
};

// 不需要默认导出，只使用命名导出