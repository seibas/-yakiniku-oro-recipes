// SVGs for floating ingredients (ginger, garlic, soy sauce, sesame)
// These are simple, stylized SVGs for demo. Replace with more detailed art as needed.

export const Ginger = (props) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" {...props}>
    <ellipse cx="24" cy="24" rx="18" ry="10" fill="#D4A373" stroke="#8B2635" strokeWidth="2" />
    <ellipse cx="32" cy="18" rx="6" ry="3" fill="#D4A373" stroke="#8B2635" strokeWidth="1.5" />
  </svg>
);

export const Garlic = (props) => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" {...props}>
    <ellipse cx="20" cy="24" rx="12" ry="8" fill="#F5F1E8" stroke="#8B2635" strokeWidth="2" />
    <ellipse cx="20" cy="16" rx="6" ry="8" fill="#F5F1E8" stroke="#8B2635" strokeWidth="1.5" />
  </svg>
);

export const SoySauce = (props) => (
  <svg width="32" height="48" viewBox="0 0 32 48" fill="none" {...props}>
    <rect x="8" y="16" width="16" height="24" rx="8" fill="#8B2635" stroke="#D4A373" strokeWidth="2" />
    <ellipse cx="16" cy="16" rx="8" ry="6" fill="#C99A83" stroke="#8B2635" strokeWidth="1.5" />
    <rect x="12" y="6" width="8" height="10" rx="4" fill="#D4A373" stroke="#8B2635" strokeWidth="1" />
  </svg>
);

export const Sesame = (props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
    <ellipse cx="8" cy="8" rx="6" ry="4" fill="#D4AF37" stroke="#8B2635" strokeWidth="1" />
  </svg>
);
