// Frontend validation utilities

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters' };
  }
  return { valid: true };
};

export const validatePhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length !== 10) {
    return { valid: false, message: 'Phone number must be 10 digits' };
  }
  return { valid: true };
};

export const validateRequired = (value, fieldName) => {
  if (!value || value.trim() === '') {
    return { valid: false, message: `${fieldName} is required` };
  }
  return { valid: true };
};

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
};

export const validateAdminLogin = (email, password) => {
  const errors = [];
  
  if (!email) {
    errors.push('Email is required');
  } else if (!validateEmail(email)) {
    errors.push('Invalid email format');
  }
  
  if (!password) {
    errors.push('Password is required');
  }
  
  return errors;
};

export const validateWorkerRegistration = (formData) => {
  const errors = [];
  
  const nameCheck = validateRequired(formData.name, 'Full Name');
  if (!nameCheck.valid) errors.push(nameCheck.message);
  
  if (!formData.email) {
    errors.push('Email is required');
  } else if (!validateEmail(formData.email)) {
    errors.push('Valid email format required');
  }
  
  const passwordCheck = validatePassword(formData.password);
  if (!passwordCheck.valid) errors.push(passwordCheck.message);
  
  if (formData.phone) {
    const phoneCheck = validatePhone(formData.phone);
    if (!phoneCheck.valid) errors.push(phoneCheck.message);
  }
  
  return errors;
};

export const validateWorkerLogin = (email, password) => {
  const errors = [];
  
  if (!email) {
    errors.push('Email is required');
  } else if (!validateEmail(email)) {
    errors.push('Invalid email format');
  }
  
  if (!password) {
    errors.push('Password is required');
  }
  
  return errors;
};

// Secure token storage
export const setAuthToken = (token) => {
  try {
    localStorage.setItem('token', token);
  } catch (error) {
    console.error('Failed to store token:', error);
  }
};

export const getAuthToken = () => {
  try {
    return localStorage.getItem('token');
  } catch (error) {
    console.error('Failed to retrieve token:', error);
    return null;
  }
};

export const removeAuthToken = () => {
  try {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
  } catch (error) {
    console.error('Failed to remove token:', error);
  }
};

// API helper with error handling
export const apiCall = async (url, options = {}) => {
  try {
    const token = getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    // Ensure URL starts with http or add backend URL
    const fullUrl = url.startsWith('http') ? url : `http://localhost:5001${url}`;

    console.log('API Call:', fullUrl, options.method || 'GET');

    const response = await fetch(fullUrl, {
      ...options,
      headers,
    });

    const data = await response.json();

    console.log('API Response:', response.status, data);

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API call failed:', error.message);
    throw error;
  }
};
