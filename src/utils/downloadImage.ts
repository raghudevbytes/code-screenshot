import { toPng } from 'html-to-image';
import { theme } from '../theme';

export async function downloadNodeAsImage(
  node: HTMLElement,
  fileName: string
): Promise<void> {
  const dataUrl = await toPng(node, {
  pixelRatio: 2,
  backgroundColor: theme.colors.editorBg,
  cacheBust: true
});


  const link = document.createElement('a');
  link.download = fileName.endsWith('.png') ? fileName : `${fileName}.png`;
  link.href = dataUrl;
  link.click();
}
