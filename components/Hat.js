const shapes = {
  cap: <><path d="M30 100C30 45 70 20 115 20s75 30 75 80z" /><path d="M150 96c28 0 44 6 44 14H110z" /></>,
  beanie: <><path d="M35 105C35 40 75 18 110 18s75 22 75 87z" /><rect x="30" y="95" width="160" height="22" rx="6" /></>,
  bucket: <><path d="M60 25h100l12 70H48z" /><path d="M20 95c0 10 40 20 90 20s90-10 90-20c-18 6-52 9-90 9s-72-3-90-9z" /></>,
};

export default function Hat({ kind = 'cap', color = '#C2305C', className = '' }) {
  return (
    <svg viewBox="0 0 220 130" fill={color} className={className} aria-hidden="true">
      {shapes[kind]}
    </svg>
  );
}
