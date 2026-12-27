const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.600-1.600-1-.9-1.600-2-1.800-2.300-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5C9.500 8.700 9 7.400 8.700 6.900c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4C6.300 7.200 5.500 8 5.500 9.400c0 1.400 1 2.800 1.100 3 .1.2 2 3.100 4.900 4.300.7.3 1.200.5 1.600.6.7.2 1.300.2 1.800.1.5-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.2-.3-.2-.6-.4z" />
    <path d="M12 2C6.500 2 2 6.500 2 12c0 1.800.5 3.600 1.400 5.100L2 22l5.100-1.300C8.500 21.500 10.200 22 12 22c5.500 0 10-4.500 10-10S17.500 2 12 2zm0 18c-1.600 0-3.200-.4-4.500-1.200l-.3-.2-3.300.9.9-3.200-.2-.3C3.700 14.700 3.200 13.400 3.200 12 3.200 7.100 7.100 3.200 12 3.200S20.800 7.100 20.800 12 16.900 20 12 20z" />
  </svg>
);
export const PhoneIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...line} aria-hidden="true"><path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.700c.1 1 .3 2 .7 2.900a2 2 0 0 1-.4 2.100L8 10a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.4 1.900.6 2.900.7a2 2 0 0 1 1.700 2.900z" /></svg>
);
export const ViberIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...line} aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-5l-4 3.500V18H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" /><path d="M8.500 7.500c.3 3.800 2.700 6.200 6.500 6.500l.8-1.600-2-1.200-.9.9c-1-.5-1.700-1.200-2.200-2.200l.9-.9-1.200-2z" /></svg>
);
export const Icon = ({ d, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...line} aria-hidden="true">{d.map((p) => <path key={p} d={p} />)}</svg>
);
export const Logo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="var(--accent)" />
    <path d="M9 24l2.500-7.500A3 3 0 0 1 14.300 14.500h11.400a3 3 0 0 1 2.800 2l2.500 7.500v6a1.500 1.500 0 0 1-1.500 1.500h-1a1.500 1.500 0 0 1-1.500-1.500v-1H12.500v1a1.500 1.500 0 0 1-1.500 1.500h-1A1.500 1.500 0 0 1 8.500 30v-6z" fill="#0B1120" />
    <circle cx="13" cy="26" r="1.800" fill="var(--accent)" /><circle cx="27" cy="26" r="1.800" fill="var(--accent)" />
  </svg>
);
