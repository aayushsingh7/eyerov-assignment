import mongoose from 'mongoose';
import Equipment from '../models/equipment.model.js';
import { createActivity } from './activity.service.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const validateId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = new Error('Invalid equipment ID');
    error.statusCode = 400;
    throw error;
  }
};

export const getAllEquipment = async ({
  search,
  type,
  status,
  page = 1,
  limit = 10,
} = {}) => {
  const filter = {};

  if (search && search.trim()) {
    filter.name = { $regex: escapeRegex(search.trim()), $options: 'i' };
  }
  if (type && type.trim()) {
    filter.type = type.trim();
  }
  if (status && status.trim()) {
    filter.status = status.trim();
  }

  const parsedPage = Math.max(1, Number(page) || 1);
  const parsedLimit = Math.min(100, Math.max(1, Number(limit) || 10));
  const skip = (parsedPage - 1) * parsedLimit;

  const [items, total] = await Promise.all([
    Equipment.find(filter)
      .populate('updatedBy', 'name email')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parsedLimit),
    Equipment.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page: parsedPage,
      limit: parsedLimit,
      totalDocuments:total,
      totalPages: Math.ceil(total / parsedLimit) || 1,
    },
  };
};

export const getEquipmentStats = async () => {
  const [total, available, inUse, maintenance] = await Promise.all([
    Equipment.countDocuments(),
    Equipment.countDocuments({ status: 'Available' }),
    Equipment.countDocuments({ status: 'In Use' }),
    Equipment.countDocuments({
      status: { $in: ['Maintenance', 'Out of Service'] },
    }),
  ]);

  return { total, available, inUse, maintenance };
};

export const getEquipmentById = async (id) => {
  validateId(id);
  const item = await Equipment.findById(id).populate('updatedBy', 'name email');
  if (!item) {
    const error = new Error('Equipment not found');
    error.statusCode = 404;
    throw error;
  }
  return item;
};

export const createEquipment = async ({ name, type, status, updatedBy }) => {
  const item = await Equipment.create({ name, type, status, updatedBy });
  await createActivity({
    user: updatedBy,
    equipment: item._id,
    equipmentName: item.name,
    action: 'created',
  });
  return item.populate('updatedBy', 'name email');
};

export const updateEquipment = async (
  id,
  { name, type, status, updatedBy }
) => {
  validateId(id);

  const existing = await Equipment.findById(id);
  if (!existing) {
    const error = new Error('Equipment not found');
    error.statusCode = 404;
    throw error;
  }

  const updates = {};
  if (name !== undefined) updates.name = name;
  if (type !== undefined) updates.type = type;
  if (status !== undefined) updates.status = status;
  if (updatedBy !== undefined) updates.updatedBy = updatedBy;

  const item = await Equipment.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).populate('updatedBy', 'name email');

  const changes = [];
  if (existing.name !== item.name) {
    changes.push({
      field: 'name',
      oldValue: existing.name,
      newValue: item.name,
    });
  }
  if (existing.type !== item.type) {
    changes.push({
      field: 'type',
      oldValue: existing.type,
      newValue: item.type,
    });
  }
  if (existing.status !== item.status) {
    changes.push({
      field: 'status',
      oldValue: existing.status,
      newValue: item.status,
    });
  }

  if (changes.length > 0) {
    await createActivity({
      user: updatedBy,
      equipment: item._id,
      equipmentName: item.name,
      action: 'updated',
      changes,
    });
  }

  return item;
};

export const deleteEquipment = async (id, userId) => {
  validateId(id);
  const item = await Equipment.findByIdAndDelete(id);
  if (!item) {
    const error = new Error('Equipment not found');
    error.statusCode = 404;
    throw error;
  }

  await createActivity({
    user: userId,
    equipment: item._id,
    equipmentName: item.name,
    action: 'deleted',
  });

  return item;
};
