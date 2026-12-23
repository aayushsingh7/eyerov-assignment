import { useEffect, useRef, useState } from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { updateEquipment } from '../../api/equipment';
import DropDown from '../ui/DropDown';
import { STATUS_OPTIONS } from './EquipmentModal';

const STATUS_STYLES = {
  Available: 'bg-green-50 text-green-700 border-green-200',
  'In Use': 'bg-blue-50 text-blue-700 border-blue-200',
  Maintenance: 'bg-amber-50 text-amber-700 border-amber-200',
  'Out of Service': 'bg-red-50 text-red-700 border-red-200',
};

const ROW_HIGHLIGHT_STYLES = {
  Available: 'bg-green-50/70',
  'In Use': 'bg-blue-50/70',
  Maintenance: 'bg-amber-50/70',
  'Out of Service': 'bg-red-50/70',
};

const formatUpdatedAt = (dateString) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} min${diffMins === 1 ? '' : 's'} ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;

  return date.toLocaleDateString();
};

const EquipmentRow = ({ item, onUpdated, onEdit, onDelete }) => {
  const [updating, setUpdating] = useState(false);
  const [rowError, setRowError] = useState('');
  const [highlighted, setHighlighted] = useState(false);
  const prevStatusRef = useRef(item.status);

  useEffect(() => {
    if (prevStatusRef.current === item.status) return;
    prevStatusRef.current = item.status;
    setHighlighted(true);

    const timer = setTimeout(() => {
      setHighlighted(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, [item.status]);

  const handleStatusChange = async (nextStatus) => {
    setUpdating(true);
    setRowError('');
    try {
      const updated = await updateEquipment(item._id, { status: nextStatus });
      if (onUpdated) {
        onUpdated(updated);
      }
    } catch (err) {
      setRowError(err.message || 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <tr
      className={`transition-colors duration-500 ${
        highlighted
          ? ROW_HIGHLIGHT_STYLES[item.status] || 'bg-gray-50'
          : 'hover:bg-gray-50/60'
      }`}
    >
      <td
        title={item.name}
        className="px-5 py-3.5 text-sm font-medium text-ink max-w-[240px] truncate whitespace-nowrap"
      >
        {item.name}
      </td>
      <td
        title={item.type}
        className="px-5 py-3.5 text-sm text-ink-muted max-w-[140px] truncate whitespace-nowrap"
      >
        {item.type}
      </td>
      <td className="px-5 py-3.5 whitespace-nowrap">
        <div className="flex flex-col items-start gap-1">
          <DropDown
            variant="pill"
            value={item.status}
            options={STATUS_OPTIONS}
            onChange={handleStatusChange}
            disabled={updating}
            className={
              STATUS_STYLES[item.status] ||
              'bg-gray-50 text-gray-700 border-gray-200'
            }
          />
          {rowError && <span className="text-xs text-red-600">{rowError}</span>}
        </div>
      </td>
      <td className="px-5 py-3.5 whitespace-nowrap max-w-[180px]">
        <div className="text-sm font-medium text-ink truncate">
          {formatUpdatedAt(item.updatedAt)}
        </div>
        {item.updatedBy?.name && (
          <div
            title={item.updatedBy.name}
            className="text-xs text-ink-muted mt-0.5 truncate"
          >
            by {item.updatedBy.name}
          </div>
        )}
      </td>
      <td className="px-5 py-3.5 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-5">
          <button
            type="button"
            onClick={() => onEdit(item)}
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-brand cursor-pointer"
          >
            <FiEdit2 size={14} />
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(item)}
            className="inline-flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700 cursor-pointer"
          >
            <FiTrash2 size={14} />
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default EquipmentRow;
