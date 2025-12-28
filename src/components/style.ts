import { theme } from "../theme";

const baseControl = {
  height: 38,
  padding: '0 12px',
  borderRadius: 10,
  fontSize: 14,
  border: `1px solid ${theme.colors.border}`,
  background: 'rgba(255,255,255,0.06)',
  color: theme.colors.text,
  outline: 'none'
};

export const inputStyle: React.CSSProperties = {
  ...baseControl,
  width: 180
};

export const selectStyle: React.CSSProperties = {
  ...baseControl,
  textTransform: 'capitalize',
  cursor: 'pointer'
};

export const buttonStyle: React.CSSProperties = {
  ...baseControl,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '0 16px',
  background: `linear-gradient(135deg, ${theme.colors.accent}, #7c3aed)`,
  border: 'none',
  fontWeight: 600,
  boxShadow: '0 10px 20px rgba(147,51,234,0.35)'
};
