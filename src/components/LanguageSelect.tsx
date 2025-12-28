import { useState, useRef, useEffect } from 'react';
import { theme } from '../theme';

interface Props {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}

export default function LanguageSelect({ value, onChange, options }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // click outside to close
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', width: 160 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          ...baseControl,
          width: '100%',
          display: 'flex',
          alignItems: 'center',       // ⭐ FIX
          justifyContent: 'space-between',
          lineHeight: '38px',
        }}
      >
        <span style={{ textTransform: 'capitalize' }}>{value}</span>
        <span>▾</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '110%',
            left: 0,
            right: 0,
            background: '#111827',
            border: `1px solid ${theme.colors.border}`,
            borderRadius: 10,
            zIndex: 1000,
            boxShadow: theme.shadow.card,
            maxHeight: 220,
            overflowY: 'auto'
          }}
        >
          {options.map((opt) => (
            <div
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  value === opt ? 'rgba(255,255,255,0.12)' : 'transparent';
              }}
              style={{
                padding: '10px 12px',
                cursor: 'pointer',
                color: theme.colors.text,
                textTransform: 'capitalize',
                background:
                  value === opt ? 'rgba(255,255,255,0.12)' : 'transparent'
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const baseControl = {
  height: 38,
  padding: '0 12px',
  borderRadius: 10,
  background: 'rgba(255,255,255,0.06)',
  color: '#e5e7eb',
  border: '1px solid rgba(255,255,255,0.15)'
};