import { Download } from 'lucide-react';
import { theme } from '../theme';
import LanguageSelect from './LanguageSelect';

interface Props {
  language: string;
  setLanguage: (v: string) => void;
  fileName: string;
  setFileName: (v: string) => void;
  onDownload: () => void;
  hasCode: boolean;
}

const LANGUAGES = [
  'javascript',
  'typescript',
  'java',
  'python',
  'cpp',
  'json',
  'html',
  'css',
  'sql'
];

export default function Toolbar({
  language,
  setLanguage,
  fileName,
  setFileName,
  onDownload,
  hasCode
}: Props) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        marginBottom: 20,
        flexWrap: 'wrap'
      }}
    >
      {/* File name */}
      <input
        value={fileName}
        onChange={(e) => setFileName(e.target.value)}
        placeholder="filename.png"
        style={inputStyle}
      />

      {/* Language */}
      <LanguageSelect
        value={language}
        onChange={setLanguage}
        options={LANGUAGES}
      />

      {/* Download */}
      <button
        onClick={onDownload}
        disabled={!hasCode}
        style={{
          ...buttonStyle,
          opacity: hasCode ? 1 : 0.5,
          cursor: hasCode ? 'pointer' : 'not-allowed'
        }}
      >
        <Download size={18} />
        Download
      </button>
    </div>
  );
}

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

const inputStyle: React.CSSProperties = {
  ...baseControl,
  width: 180
};

const buttonStyle: React.CSSProperties = {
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