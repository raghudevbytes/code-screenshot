interface ResizeHandleProps {
  onResize: (deltaPx: number) => void;
  leftPercent: number;
}

export default function ResizeHandle({
  onResize,
  leftPercent
}: ResizeHandleProps) {
  let startX = 0;

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    startX = e.clientX;

    const onMove = (e: MouseEvent) => {
      onResize(e.clientX - startX);
      startX = e.clientX;
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  return (
    <div
      onMouseDown={onMouseDown}
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: `${leftPercent}%`,   // 🔑 exact divider location
        width: 12,
        transform: 'translateX(-6px)',
        cursor: 'col-resize',
        zIndex: 50,
        background: 'rgba(255,255,255,0.06)'
      }}
    >
      {/* grab indicator */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 4,
          height: 40,
          borderRadius: 2,
          background: 'rgba(255,255,255,0.4)'
        }}
      />
    </div>
  );
}
