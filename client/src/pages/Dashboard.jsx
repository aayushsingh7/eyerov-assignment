import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiLogOut, FiPlus, FiSearch, FiTrash2 } from 'react-icons/fi';
import Button from '../components/ui/Button';
import DropDown from '../components/ui/DropDown';
import ConfirmModal from '../components/equipment/ConfirmModal';
import EquipmentModal, {
  STATUS_OPTIONS,
  TYPE_OPTIONS,
} from '../components/equipment/EquipmentModal';

const STATUS_STYLES = {
  Available: 'bg-green-50 text-green-700 border-green-200',
  'In Use': 'bg-blue-50 text-blue-700 border-blue-200',
  Maintenance: 'bg-amber-50 text-amber-700 border-amber-200',
  'Out of Service': 'bg-red-50 text-red-700 border-red-200',
};

const demoData = [
  {
    _id: '1',
    name: 'BlueROV Thruster T200',
    type: 'Thruster',
    status: 'Available',
    updatedAt: '2 mins ago',
  },
  {
    _id: '2',
    name: '4K Underwater Camera',
    type: 'Camera',
    status: 'In Use',
    updatedAt: '14 mins ago',
  },
  {
    _id: '3',
    name: 'Depth Pressure Sensor',
    type: 'Sensor',
    status: 'Maintenance',
    updatedAt: '1 hour ago',
  },
  {
    _id: '4',
    name: 'Tether Reel 150m',
    type: 'Tether',
    status: 'Out of Service',
    updatedAt: 'Yesterday',
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [items] = useState(demoData);
  const [isLive] = useState(false);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const handleStatusChange = () => {};

  const handleSave = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = () => {
    setDeletingItem(null);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const openAddModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const filteredItems = items;

  const stats = {
    total: 0,
    available: 0,
    inUse: 0,
    maintenance: 0,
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
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search equipment..."
                className="input pl-9 py-2 text-sm"
              />
            </div>

            <DropDown
              value={typeFilter}
              onChange={setTypeFilter}
              options={TYPE_OPTIONS}
              placeholder="All Types"
              className="w-full sm:w-40"
            />

            <DropDown
              value={statusFilter}
              onChange={setStatusFilter}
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
                {filteredItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-12 text-center text-sm text-ink-muted"
                    >
                      {items.length === 0
                        ? 'No equipment added yet. Click "Add Equipment" to get started.'
                        : 'No equipment matches your current search or filters.'}
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr
                      key={item._id}
                      className="hover:bg-gray-50/60 transition-colors"
                    >
                      <td className="px-5 py-3.5 text-sm font-medium text-ink">
                        {item.name}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-ink-muted">
                        {item.type}
                      </td>
                      <td className="px-5 py-3.5">
                        <DropDown
                          variant="pill"
                          value={item.status}
                          options={STATUS_OPTIONS}
                          onChange={(next) => handleStatusChange(item._id, next)}
                          className={
                            STATUS_STYLES[item.status] ||
                            'bg-gray-50 text-gray-700 border-gray-200'
                          }
                        />
                      </td>
                      <td className="px-5 py-3.5 text-sm text-ink-muted">
                        {item.updatedAt || '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openEditModal(item)}
                            className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-brand cursor-pointer"
                          >
                            <FiEdit2 size={14} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingItem(item)}
                            className="inline-flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700 cursor-pointer"
                          >
                            <FiTrash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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
      />
    </div>
  );
};

export default Dashboard;
