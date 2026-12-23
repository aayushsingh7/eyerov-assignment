import { getActivities } from '../services/activity.service.js';

export const listActivities = async (req, res) => {
  try {
    const { page, limit } = req.query;
    const result = await getActivities({ page, limit });
    return res.status(200).json(result);
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({ message: err.message || 'Server error' });
  }
};
