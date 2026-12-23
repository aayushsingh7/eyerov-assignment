import {
  createEquipment,
  deleteEquipment,
  getAllEquipment,
  getEquipmentById,
  getEquipmentStats,
  updateEquipment,
} from '../services/equipment.service.js';

const handleError = (res, err) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  const status = err.statusCode || 500;
  return res.status(status).json({ message: err.message || 'Server error' });
};

export const listEquipment = async (req, res) => {
  try {
    const { search, type, status, page, limit } = req.query;
    const result = await getAllEquipment({ search, type, status, page, limit });
    return res.status(200).json(result);
  } catch (err) {
    return handleError(res, err);
  }
};

export const getStats = async (req, res) => {
  try {
    const stats = await getEquipmentStats();
    return res.status(200).json(stats);
  } catch (err) {
    return handleError(res, err);
  }
};

export const getEquipment = async (req, res) => {
  try {
    const item = await getEquipmentById(req.params.id);
    return res.status(200).json(item);
  } catch (err) {
    return handleError(res, err);
  }
};

export const addEquipment = async (req, res) => {
  try {
    const { name, type, status } = req.body;
    if (!name || !type) {
      return res.status(400).json({ message: 'Name and type are required' });
    }
    const item = await createEquipment({
      name,
      type,
      status,
      updatedBy: req.user._id,
    });
    req.app.get('io')?.to('equipment').emit('equipment:created', item);
    return res.status(201).json(item);
  } catch (err) {
    return handleError(res, err);
  }
};

export const editEquipment = async (req, res) => {
  try {
    const { name, type, status } = req.body;
    const previous = await getEquipmentById(req.params.id);
    const item = await updateEquipment(req.params.id, {
      name,
      type,
      status,
      updatedBy: req.user._id,
    });
    const io = req.app.get('io');

    if (io) {
      const detailsChanged =
        previous.name !== item.name || previous.type !== item.type;
      const statusChanged = previous.status !== item.status;

      if (detailsChanged) {
        io.to('equipment').emit('equipment:updated', item);
      } else if (statusChanged) {
        io.to('equipment').emit('equipment:status-changed', item);
      }
    }

    return res.status(200).json(item);
  } catch (err) {
    return handleError(res, err);
  }
};

export const removeEquipment = async (req, res) => {
  try {
    const item = await deleteEquipment(req.params.id, req.user._id);
    req.app.get('io')?.to('equipment').emit('equipment:deleted', { _id: item._id });
    return res.status(200).json({ message: 'Equipment deleted', _id: item._id });
  } catch (err) {
    return handleError(res, err);
  }
};
