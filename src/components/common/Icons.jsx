/** Reusable SVG icon primitive */
export function Icon({ d, size = 20, color = 'currentColor', ...rest }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      {...rest}
    >
      <path d={d} />
    </svg>
  );
}

export const IHome     = () => <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10" />;
export const ISearch   = () => <Icon d="M11 17.25a6.25 6.25 0 1 1 0-12.5 6.25 6.25 0 0 1 0 12.5zM16 16l4.5 4.5" />;
export const IBooking  = () => <Icon d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />;
export const IBell     = () => <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />;
export const IUser     = () => <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />;
export const ILogout   = () => <Icon d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />;
export const IMapPin   = () => <Icon d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0zM12 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0" size={16} />;
export const ICheck    = () => <Icon d="M20 6L9 17l-5-5" size={16} color="#10B981" />;
export const IXMark    = () => <Icon d="M18 6L6 18M6 6l12 12" size={16} color="#EF4444" />;
export const IQr       = () => <Icon d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17 14h1M14 14h1M14 17h3v3M18 17h3" size={20} />;
export const IPlus     = () => <Icon d="M12 5v14M5 12h14" size={18} />;
export const IChevronR = () => <Icon d="M9 18l6-6-6-6" size={18} />;
export const IChevronL = () => <Icon d="M15 18l-6-6 6-6" size={18} />;

export const IWorker = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
    <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
    <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
  </svg>
);

export const IStar = ({ filled = false }) => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill={filled ? '#F59E0B' : 'none'} stroke="#F59E0B" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
