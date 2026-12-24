import { useCallback, useEffect, useState } from 'react';
import { FiArrowRight, FiX } from 'react-icons/fi';
import { fetchActivities } from '../../api/activity';
import Pagination from '../ui/Pagination';

const PAGE_LIMIT = 10;

const ACTION_CONFIG = {
  created: {
    label: 'added a new equipment',
    rowClass: 'bg-green-50/70 border-green-200',
  },
  updated: {
    label: 'updated equipment',
    rowClass: 'bg-amber-50/70 border-amber-200',
  },
  deleted: {
    label: 'deleted equipment',
    rowClass: 'bg-red-50/70 border-red-200',
  },
};

const formatRelativeTime = (dateString) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';

  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) {
    return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
  }

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) {
    return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) {
    return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  }

  return date.toLocaleDateString();
};

const ActivityModal = ({ isOpen, onClose }) => {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_LIMIT,
    totalDocuments: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadActivities = useCallback(async (targetPage) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchActivities({
        page: targetPage,
        limit: PAGE_LIMIT,
      });
      setItems(data.items || []);
      if (data.pagination) {
        setPagination(data.pagination);
      }
    } catch (err) {
      setError(err.message || 'Could not load activity log.');
    } finally {
      setLoading(false);
    }
  }, [])

  const handleClose = () => {
    setPage(1);
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      loadActivities(page);
    }
  }, [isOpen, page, loadActivities]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-0 min-[450px]:p-4"
      onClick={handleClose}
    >
      <div
        className="card rounded-none min-[450px]:rounded-xl w-full max-w-none min-[450px]:max-w-xl h-screen max-h-screen min-[450px]:h-full min-[450px]:max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-ink">Activity Log</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Recent changes made across equipment records.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close activity modal"
            className="text-ink-muted hover:text-ink cursor-pointer"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {error && <div className="alert-error mb-3">{error}</div>}

          {loading ? (
            <p className="py-12 text-center text-sm text-ink-muted">
              Loading activity...
            </p>
          ) : items.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-muted">
              No activity recorded yet.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {items.map((activity) => {
                const config =
                  ACTION_CONFIG[activity.action] || ACTION_CONFIG.updated;

                return (
                  <li
                    key={activity._id}
                    className={`rounded-lg border px-4 py-3 ${config.rowClass}`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-sm text-ink">
                          <span className="font-semibold">
                            {activity.user?.name || 'Unknown user'}
                          </span>{' '}
                          <span className="text-ink-muted">{config.label}</span>
                        </p>
                        <span className="text-xs text-ink-muted shrink-0">
                          {formatRelativeTime(activity.createdAt)}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-ink mt-0.5 break-words">
                        {activity.equipmentName}
                      </p>

                      {activity.changes?.length > 0 && (
                        <div className="mt-1.5 pl-2.5 border-l-2 border-border space-y-1">
                          {activity.changes.map((change) => (
                            <div
                              key={change.field}
                              className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs"
                            >
                              <span className="shrink-0 font-semibold uppercase tracking-wide text-[10px] text-ink-muted">
                                {change.field}:
                              </span>
                              <span className="text-ink-muted">
                                {String(change.oldValue ?? '—')}
                              </span>
                              <FiArrowRight
                                size={12}
                                className="text-ink-muted shrink-0"
                              />
                              <span className="font-medium text-ink">
                                {String(change.newValue ?? '—')}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          total={pagination.totalDocuments}
          itemLabel="events"
          onPageChange={setPage}
          disabled={loading}
          className="px-6"
        />
      </div>
    </div>
  );
};

export default ActivityModal;
