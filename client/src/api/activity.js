import request from '../lib/api';

export const fetchActivities = ({ page = 1, limit = 10 } = {}) => {
  const params = new URLSearchParams();
  params.set('page', page);
  params.set('limit', limit);

  return request(`/api/activities?${params.toString()}`);
};
