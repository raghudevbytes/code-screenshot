import { forwardRef, type ReactNode } from 'react';
import { theme } from '../theme';

interface Props {
  title: string;
  children: ReactNode;
}

const MacWindowFrame = forwardRef<HTMLDivElement, Props>(
  ({ title, children }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          background: theme.colors.editorBg,
          borderRadius: theme.radius.md,
          overflow: 'auto',
          boxShadow: theme.shadow.card,
          minWidth: 320,
          minHeight: 240
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            height: 42,
            background: theme.colors.titleBar,
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            gap: 8,
            position: 'sticky',
            top: 0,
            zIndex: 1
          }}
        >
          <Dot color="#ff5f56" />
          <Dot color="#ffbd2e" />
          <Dot color="#27c93f" />

          <span
            style={{
              marginLeft: 12,
              color: theme.colors.text,
              fontSize: 13,
              opacity: 0.85
            }}
          >
            {title}
          </span>
        </div>

        {/* Code */}
        <div
          style={{
            padding: 20,
            background: theme.colors.editorBg
          }}
        >
          {children}
        </div>
      </div>
    );
  }
);

function Dot({ color }: { color: string }) {
  return (
    <span
      style={{
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: color
      }}
    />
  );
}

export default MacWindowFrame;
