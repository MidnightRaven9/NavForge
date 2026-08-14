import React, { useState } from 'react';
import { Download, Check } from 'lucide-react';

interface ExportButtonProps {
  svgId: string;               // ID of the SVG element or wrapper to export
  label?: string;              // Custom button text, e.g. "Export Back"
  fileName?: string;           // Optional filename for the PNG
  pixelRatio?: number;         // Scale factor for high-res export (default 4 for 512x512)
  exportPadding?: number;      // Transparent padding margin percentage (0 - 50, default 10)
  className?: string;          // Optional custom styling classes
}

const ExportButton: React.FC<ExportButtonProps> = ({
  svgId,
  label = 'Export PNG',
  fileName = 'nav_icon.png',
  pixelRatio = 4,
  exportPadding = 10,
  className = '',
}) => {
  const [downloaded, setDownloaded] = useState(false);

  const downloadPNG = () => {
    const targetElement = document.getElementById(svgId);
    if (!targetElement) {
      console.error(`Target element with id "${svgId}" not found`);
      return;
    }

    const svgElement = (
      targetElement.tagName.toLowerCase() === 'svg'
        ? targetElement
        : targetElement.querySelector('svg')
    ) as unknown as SVGSVGElement | null;

    if (!svgElement) {
      console.error(`No SVG element found inside target "#${svgId}"`);
      return;
    }

    // Clone SVG to avoid mutating live DOM
    const clonedSvg = svgElement.cloneNode(true) as unknown as SVGSVGElement;
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    // Remove glow filter from export
    clonedSvg.style.filter = 'none';
    clonedSvg.removeAttribute('filter');

    // Remove any embedded full-canvas background rectangles (e.g. from AI generations)
    

    // Get SVG dimensions safely
    let width = 48;
    let height = 48;

    try {
      const viewBox = svgElement.viewBox?.baseVal;
      const widthAttr = parseFloat(svgElement.getAttribute('width') || '0');
      const heightAttr = parseFloat(svgElement.getAttribute('height') || '0');
      width = widthAttr || viewBox?.width || svgElement.clientWidth || 48;
      height = heightAttr || viewBox?.height || svgElement.clientHeight || 48;
    } catch {
      width = 48;
      height = 48;
    }

    clonedSvg.setAttribute('width', String(width));
    clonedSvg.setAttribute('height', String(height));

    // Serialize SVG to string
    const svgData = new XMLSerializer().serializeToString(clonedSvg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const image = new window.Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const canvasSize = Math.max(128, width * pixelRatio);
      canvas.width = canvasSize;
      canvas.height = canvasSize;

      const context = canvas.getContext('2d');
      if (!context) {
        URL.revokeObjectURL(url);
        return;
      }

      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';

      // Clear canvas for transparent background
      context.clearRect(0, 0, canvasSize, canvasSize);

      // Calculate centered drawing rectangle with transparent margin padding
      const paddingPercent = exportPadding / 100;
      const drawSize = canvasSize * (1 - paddingPercent * 2);
      const offset = (canvasSize - drawSize) / 2;

      // Draw SVG centered inside canvas with transparent padding around it
      context.drawImage(image, offset, offset, drawSize, drawSize);

      // Create PNG data URL and trigger download
      const pngDataUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngDataUrl;
      downloadLink.download = fileName;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
    };

    image.onerror = (err) => {
      console.error('Failed to load SVG as image for PNG conversion:', err);
      URL.revokeObjectURL(url);
    };

    image.src = url;
  };

  return (
    <button
      onClick={downloadPNG}
      className={
        className ||
        'flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#0a0a0c] hover:bg-[#1a1a20] border border-[#2effff] text-xs font-mono-code font-bold uppercase text-[#2effff] transition-all cursor-pointer shadow-[2px_2px_0px_#2effff]'
      }
    >
      {downloaded ? (
        <Check className="w-3.5 h-3.5 text-[#2effff]" />
      ) : (
        <Download className="w-3.5 h-3.5 text-[#2effff]" />
      )}
      <span>{label}</span>
    </button>
  );
};

export default ExportButton;
