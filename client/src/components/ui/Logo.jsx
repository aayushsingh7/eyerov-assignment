const Logo = ({ className = '' }) => {
  return (
    <div
      className={`inline-flex flex-col min-[390px]:flex-row min-[390px]:items-baseline gap-0.5 min-[390px]:gap-1.5 ${className}`}
    >
      <span className="font-extrabold tracking-tight leading-none">
        <span className="text-[#333333]">Eye</span>
        <span className="text-[#00a8e8]">ROV</span>
      </span>
      <span className="text-sm font-medium text-ink-muted">
        Equipment Tracker
      </span>
    </div>
  );
};

export default Logo;
