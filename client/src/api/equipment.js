import request from '../lib/api';

export const fetchEquipment = ({ search, type, status, page, limit } = {}) => {
  const params = new URLSearchParams();

  if (search && search.trim()) params.set('search', search.trim());
  if (type && type !== 'All') params.set('type', type);
  if (status && status !== 'All') params.set('status', status);
  if (page) params.set('page', page);
  if (limit) params.set('limit', limit);

  const query = params.toString();
  return request(`/api/equipment${query ? `?${query}` : ''}`);
};

export const fetchEquipmentStats = () => {
  return request('/api/equipment/stats');
};

export const fetchEquipmentById = (id) => {
  return request(`/api/equipment/${id}`);
};

export const createEquipment = (payload) => {
  return request('/api/equipment', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

export const updateEquipment = (id, payload) => {
  return request(`/api/equipment/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
};

export const deleteEquipment = (id) => {
  return request(`/api/equipment/${id}`, {
    method: 'DELETE',
  });
};
