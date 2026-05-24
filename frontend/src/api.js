const BASE = '/api';

const api = {
  async post(url, data) {
    const res = await fetch(BASE + url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async postForm(url, formData) {
    const res = await fetch(BASE + url, { method: 'POST', body: formData });
    return res.json();
  },

  async get(url) {
    const res = await fetch(BASE + url);
    return res.json();
  },

  async put(url, data) {
    const res = await fetch(BASE + url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async delete(url) {
    const res = await fetch(BASE + url, { method: 'DELETE' });
    return res.json();
  },

  // Auth
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),

  // Complaints
  submitComplaint: (formData) => api.postForm('/complaints/', formData),
  getUserComplaints: (userId, status) =>
    api.get(`/complaints/user/${userId}${status ? `?status=${status}` : ''}`),
  getAllComplaints: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return api.get(`/complaints/all${q ? `?${q}` : ''}`);
  },
  updateComplaint: (id, data) => api.put(`/complaints/${id}`, data),
  deleteComplaint: (id) => api.delete(`/complaints/${id}`),

  // Analytics
  getStats: () => api.get('/analytics/stats'),

  imageUrl: (path) => path ? `/api/complaints/uploads/${path}` : null,
};

export default api;
