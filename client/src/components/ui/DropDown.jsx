import { FiChevronDown } from 'react-icons/fi';

const DropDown = ({
  value,
  onChange,
  options = [],
  placeholder,
  disabled = false,
  variant = 'default',
  className = '',
}) => {
  const variantClass =
    variant === 'pill'
      ? 'appearance-none text-xs font-medium pl-3 pr-7 py-1.5 rounded-full border cursor-pointer outline-none transition disabled:opacity-60 disabled:cursor-not-allowed'
      : 'appearance-none input py-2 pr-8 text-sm bg-surface cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

  return (
    <div className={`relative inline-block ${variant === 'default' ? 'w-full sm:w-auto' : ''}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`${variantClass} ${className}`}
      >
        {placeholder && (
          <option value="All" className="bg-white text-ink">
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option} value={option} className="bg-white text-ink">
            {option}
          </option>
        ))}
      </select>
      <FiChevronDown
        size={variant === 'pill' ? 13 : 15}
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-70"
      />
    </div>
  );
};

export default DropDown;
