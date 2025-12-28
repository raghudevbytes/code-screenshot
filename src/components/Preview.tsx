import type { RefObject, CSSProperties } from 'react';
import MacWindowFrame from './MacWindowFrame';
import { theme } from '../theme';

interface Props {
  html: string;
  previewRef: RefObject<HTMLDivElement | null>;
  fileName: string;
  style?: CSSProperties;
}

export default function Preview({
  html,
  previewRef,
  fileName,
  style
}: Props) {
  return (
    <div style={{ ...style }}>
      <MacWindowFrame ref={previewRef} title={fileName}>
        {html ? (
          <div
            className="preview-scroll"
            style={{
              overflow: 'auto',
              maxHeight: '100%',
              padding: 16
            }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <div
            style={{
              color: theme.colors.muted,
              fontStyle: 'italic',
              padding: 16
            }}
          >
            Preview will appear here…
          </div>
        )}
      </MacWindowFrame>
    </div>
  );
}
