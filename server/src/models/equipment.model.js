import mongoose from 'mongoose';

const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['ROV', 'Thruster', 'Camera', 'Sensor', 'Battery', 'Tether', 'Other'],
    },
    status: {
      type: String,
      required: true,
      enum: ['Available', 'In Use', 'Maintenance', 'Out of Service'],
      default: 'Available',
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Equipment', equipmentSchema);
