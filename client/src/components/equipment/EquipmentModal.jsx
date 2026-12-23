import { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import Button from '../ui/Button';
import DropDown from '../ui/DropDown';
import Input from '../ui/Input';

export const TYPE_OPTIONS = [
  'ROV',
  'Thruster',
  'Camera',
  'Sensor',
  'Battery',
  'Tether',
  'Other',
];

export const STATUS_OPTIONS = [
  'Available',
  'In Use',
  'Maintenance',
  'Out of Service',
];

const EquipmentModal = ({ isOpen, initialData, onClose, onSave, loading }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState(TYPE_OPTIONS[0]);
  const [status, setStatus] = useState(STATUS_OPTIONS[0]);
  const [error, setError] = useState('');

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (isOpen) {
      setName(initialData?.name || '');
      setType(initialData?.type || TYPE_OPTIONS[0]);
      setStatus(initialData?.status || STATUS_OPTIONS[0]);
      setError('');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const hasChanges = isEditing
    ? name.trim() !== (initialData.name || '') ||
      type !== initialData.type ||
      status !== initialData.status
    : true;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hasChanges) return;
    if (!name.trim()) {
      setError('Equipment name is required.');
      return;
    }
    setError('');
    onSave({ name: name.trim(), type, status });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="card w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-ink">
            {isEditing ? 'Edit Equipment' : 'Add Equipment'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-ink-muted hover:text-ink cursor-pointer"
          >
            <FiX size={20} />
          </button>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Input
            id="equipment-name"
            label="Equipment name"
            placeholder="e.g. BlueROV Thruster T200"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />

          <div>
            <label htmlFor="equipment-type" className="label">
              Type
            </label>
            <DropDown
              id="equipment-type"
              value={type}
              onChange={setType}
              options={TYPE_OPTIONS}
              fullWidth
            />
          </div>

          <div>
            <label htmlFor="equipment-status" className="label">
              Status
            </label>
            <DropDown
              id="equipment-status"
              value={status}
              onChange={setStatus}
              options={STATUS_OPTIONS}
              fullWidth
            />
          </div>

          {isEditing && initialData?.updatedBy && (
            <div className="rounded-md bg-surface-muted border border-border px-3 py-2.5">
              <p className="text-xs font-medium text-ink-muted">
                Last Updated By
              </p>
              <p className="text-sm font-medium text-ink mt-0.5">
                {initialData.updatedBy.name}
              </p>
              <p className="text-xs text-ink-muted">
                {initialData.updatedBy.email}
              </p>
            </div>
          )}

          {error && <div className="alert-error">{error}</div>}

          <div className="flex items-center justify-end gap-3 mt-2">
            <Button variant="secondary" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={loading || !hasChanges}
            >
              {loading
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Add Equipment'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EquipmentModal;
