import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiPlus, FiSearch } from 'react-icons/fi';
import { logoutUser } from '../api/auth';
import { socket } from '../lib/socket';
import {
  createEquipment,
  deleteEquipment,
  fetchEquipment,
  fetchEquipmentStats,
  updateEquipment,
} from '../api/equipment';
import Button from '../components/ui/Button';
import DropDown from '../components/ui/DropDown';
import ConfirmModal from '../components/equipment/ConfirmModal';
import EquipmentModal, {
  STATUS_OPTIONS,
  TYPE_OPTIONS,
} from '../components/equipment/EquipmentModal';
import EquipmentRow from '../components/equipment/EquipmentRow';

const PAGE_LIMIT = 10;

const Dashboard = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    inUse: 0,
    maintenance: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isLive, setIsLive] = useState(socket.connected);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // socket.io
    const handleConnect = () => setIsLive(true);
    const handleDisconnect = () => setIsLive(false);

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleDisconnect);

    socket.connect();

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleDisconnect);
      socket.disconnect();
    };
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const data = await fetchEquipmentStats();
      setStats(data);
    } catch {
      return;
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const loadEquipment = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchEquipment({
        search: debouncedSearch,
        type: typeFilter,
        status: statusFilter,
        page,
        limit: PAGE_LIMIT,
      });
      setItems(data.items || []);
      if (data.pagination) {
        setPagination(data.pagination);
      }
    } catch (err) {
      setError(err.message || 'Could not load equipment.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, typeFilter, statusFilter, page]);

  useEffect(() => {
    loadEquipment();
  }, [loadEquipment]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    const handleCreated = () => {
      loadEquipment();
      loadStats();
    };

    const handleUpdated = (updated) => {
      setItems((prev) =>
        prev.map((row) => (row._id === updated._id ? updated : row))
      );
      loadStats();
    };

    const handleDeleted = () => {
      loadEquipment();
      loadStats();
    };

    socket.on('equipment:created', handleCreated);
    socket.on('equipment:updated', handleUpdated);
    socket.on('equipment:status-changed', handleUpdated);
    socket.on('equipment:deleted', handleDeleted);

    return () => {
      socket.off('equipment:created', handleCreated);
      socket.off('equipment:updated', handleUpdated);
      socket.off('equipment:status-changed', handleUpdated);
      socket.off('equipment:deleted', handleDeleted);
    };
  }, [loadEquipment, loadStats]);

  const handleRowUpdated = (updated) => {
    setItems((prev) =>
      prev.map((row) => (row._id === updated._id ? updated : row))
    );
    loadStats();
  };

  const handleSave = async (payload) => {
    setSaving(true);
    setError('');
    try {
      if (editingItem) {
        await updateEquipment(editingItem._id, payload);
      } else {
        await createEquipment(payload);
      }
      setModalOpen(false);
      setEditingItem(null);
      await Promise.all([loadEquipment(), loadStats()]);
    } catch (err) {
      setError(err.message || 'Could not save equipment.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    setDeleting(true);
    setError('');
    try {
      await deleteEquipment(deletingItem._id);
      setDeletingItem(null);
      if (items.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await loadEquipment();
      }
      await loadStats();
    } catch (err) {
      setError(err.message || 'Could not delete equipment.');
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      navigate('/login');
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleTypeChange = (value) => {
    setTypeFilter(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const openAddModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-surface-muted flex flex-col">
      <header className="bg-surface border-b border-border sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-brand text-white inline-flex items-center justify-center text-sm font-bold tracking-tight">
              ER
            </span>
            <span className="text-base sm:text-lg font-bold tracking-tight text-ink">
              EyeROV Equipment Tracker
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                isLive
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : 'bg-red-50 text-red-700 border-red-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isLive ? 'bg-green-500' : 'bg-red-500'
                }`}
              />
              {isLive ? 'Realtime Sync: Online' : 'Realtime Sync: Offline'}
            </span>

            <Button
              variant="secondary"
              onClick={handleLogout}
              className="py-1.5 px-3 text-sm"
            >
              <FiLogOut size={15} />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-6 py-8 flex-1">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="card p-5">
            <p className="text-sm font-medium text-ink-muted">Total Equipment</p>
            <p className="text-3xl font-bold tracking-tight text-ink mt-2">
              {stats.total}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-sm font-medium text-ink-muted">Available</p>
            <p className="text-3xl font-bold tracking-tight text-ink mt-2">
              {stats.available}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-sm font-medium text-ink-muted">In Use</p>
            <p className="text-3xl font-bold tracking-tight text-ink mt-2">
              {stats.inUse}
            </p>
          </div>
          <div className="card p-5">
            <p className="text-sm font-medium text-ink-muted">
              Maintenance / Out
            </p>
            <p className="text-3xl font-bold tracking-tight text-ink mt-2">
              {stats.maintenance}
            </p>
          </div>
        </section>

        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-xs">
              <FiSearch
                size={16}
                className="text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search equipment..."
                className="input pl-9 py-2 text-sm"
              />
            </div>

            <DropDown
              value={typeFilter}
              onChange={handleTypeChange}
              options={TYPE_OPTIONS}
              placeholder="All Types"
              className="w-full sm:w-40"
            />

            <DropDown
              value={statusFilter}
              onChange={handleStatusFilterChange}
              options={STATUS_OPTIONS}
              placeholder="All Statuses"
              className="w-full sm:w-44"
            />
          </div>

          <Button
            variant="primary"
            onClick={openAddModal}
            className="py-2 text-sm"
          >
            <FiPlus size={16} />
            Add Equipment
          </Button>
        </section>

        {error && <div className="alert-error mb-4">{error}</div>}

        <section className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-gray-50/70">
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Name
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Type
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Status
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Last Updated
                  </th>
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink-muted text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-12 text-center text-sm text-ink-muted"
                    >
                      Loading equipment...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-12 text-center text-sm text-ink-muted"
                    >
                      {debouncedSearch || typeFilter !== 'All' || statusFilter !== 'All'
                        ? 'No equipment matches your current search or filters.'
                        : 'No equipment added yet. Click "Add Equipment" to get started.'}
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <EquipmentRow
                      key={item._id}
                      item={item}
                      onUpdated={handleRowUpdated}
                      onEdit={openEditModal}
                      onDelete={setDeletingItem}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-3 border-t border-border bg-gray-50/40">
              <p className="text-sm text-ink-muted">
                Page {pagination.page} of {pagination.totalPages} ({pagination.total}{' '}
                items)
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page <= 1 || loading}
                  className="py-1.5 px-3 text-sm"
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    setPage((prev) => Math.min(pagination.totalPages, prev + 1))
                  }
                  disabled={page >= pagination.totalPages || loading}
                  className="py-1.5 px-3 text-sm"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>

      <EquipmentModal
        isOpen={modalOpen}
        initialData={editingItem}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
        loading={saving}
      />

      <ConfirmModal
        isOpen={Boolean(deletingItem)}
        title="Delete Equipment"
        message={
          deletingItem
            ? `Are you sure you want to delete "${deletingItem.name}"? This action cannot be undone.`
            : ''
        }
        onCancel={() => setDeletingItem(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
};

export default Dashboard;
