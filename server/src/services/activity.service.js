import Activity from '../models/activity.model.js';

export const createActivity = async ({
  user,
  equipment = null,
  equipmentName,
  action,
  changes = [],
}) => {
  const activity = await Activity.create({
    user,
    equipment,
    equipmentName,
    action,
    changes,
  });

  return activity.populate('user', 'name email');
};

export const getActivities = async ({ page = 1, limit = 20 } = {}) => {
  const parsedPage = Math.max(1, Number(page) || 1);
  const parsedLimit = Math.min(100, Math.max(1, Number(limit) || 20));
  const skip = (parsedPage - 1) * parsedLimit;

  const [items, total] = await Promise.all([
    Activity.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parsedLimit),
    Activity.countDocuments(),
  ]);

  return {
    items,
    pagination: {
      page: parsedPage,
      limit: parsedLimit,
      totalDocuments: total,
      totalPages: Math.ceil(total / parsedLimit) || 1,
    },
  };
};
