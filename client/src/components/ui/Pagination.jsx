import Button from './Button';

const Pagination = ({
  page,
  totalPages,
  total,
  itemLabel = 'items',
  onPageChange,
  disabled = false,
  className = '',
}) => {
  if (totalPages <= 1) return null;

  return (
    <div
      className={`flex items-center justify-between px-5 py-3 border-t border-border bg-gray-50/40 ${className}`}
    >
      <p className="text-sm text-ink-muted">
        Page {page} of {totalPages}
        {total !== undefined ? ` (${total} ${itemLabel})` : ''}
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1 || disabled}
          className="py-1.5 px-3 text-sm"
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages || disabled}
          className="py-1.5 px-3 text-sm"
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
