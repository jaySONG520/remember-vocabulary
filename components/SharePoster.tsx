import React, { useRef, useEffect, useState } from 'react';
import { Word } from '../types';

interface SharePosterProps {
  word: Word;
  quote: string;
  onClose: () => void;
}

const SharePoster: React.FC<SharePosterProps> = ({ word, quote, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High DPI setup
    const dpr = window.devicePixelRatio || 1;
    const width = 320;
    const height = 480;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // -- Draw Background (Morandi Green/Grey) --
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#E4EFE7'); // Light Sage
    gradient.addColorStop(1, '#D6D3D1'); // Warm Grey
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // -- Decor Elements --
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(width + 20, -20, 100, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(85, 139, 110, 0.1)'; // Primary low opacity
    ctx.beginPath();
    ctx.arc(-20, height / 2, 60, 0, Math.PI * 2);
    ctx.fill();

    // -- Content Box --
    ctx.shadowColor = 'rgba(0, 0, 0, 0.05)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#FFFFFF';
    ctx.roundRect(20, 40, width - 40, 280, 16);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // -- Word --
    ctx.fillStyle = '#1F2937';
    ctx.font = 'bold 32px "Plus Jakarta Sans"';
    ctx.textAlign = 'center';
    ctx.fillText(word.term, width / 2, 100);

    // -- Phonetic --
    ctx.fillStyle = '#6B7280';
    ctx.font = 'italic 16px "Noto Serif SC"';
    ctx.fillText(word.phonetic, width / 2, 130);

    // -- Definition --
    ctx.fillStyle = '#374151';
    ctx.font = '16px "Noto Serif SC"';
    const splitText = (text: string, maxWidth: number) => {
        const words = text.split(' ');
        let line = '';
        const lines = [];
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            const testWidth = metrics.width;
            if (testWidth > maxWidth && n > 0) {
                lines.push(line);
                line = words[n] + ' ';
            } else {
                line = testLine;
            }
        }
        lines.push(line);
        return lines;
    };
    
    const lines = splitText(word.definition, width - 80);
    let y = 180;
    lines.forEach(line => {
        ctx.fillText(line, width / 2, y);
        y += 24;
    });

    // -- Date --
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    ctx.fillStyle = '#558B6E';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(dateStr, width / 2, 290);

    // -- Quote --
    ctx.fillStyle = '#4B5563';
    ctx.font = 'italic 12px "Noto Serif SC"';
    const quoteLines = splitText(`"${quote}"`, width - 60);
    let qy = 360;
    quoteLines.forEach(l => {
        ctx.fillText(l, width / 2, qy);
        qy += 18;
    });

    // -- QR Placeholder (Circle) --
    ctx.fillStyle = '#E5E7EB';
    ctx.beginPath();
    ctx.arc(width / 2, 420, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '10px sans-serif';
    ctx.fillText("Code", width / 2, 424);

    // Convert to Image
    setImageUrl(canvas.toDataURL('image/png'));

  }, [word, quote]);

  const handleSave = () => {
      if (imageUrl) {
          const link = document.createElement('a');
          link.download = `healing-vocab-${word.term}.png`;
          link.href = imageUrl;
          link.click();
      }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-6 animate-fade-in backdrop-blur-sm">
        <div className="bg-white rounded-3xl p-4 w-full max-w-sm flex flex-col items-center">
            <h3 className="font-bold text-text-main mb-4">Share Card</h3>
            
            {/* Hidden Canvas source */}
            <canvas ref={canvasRef} className="hidden" style={{ width: '320px', height: '480px' }} />
            
            {/* Generated Image Display */}
            {imageUrl ? (
                <img src={imageUrl} alt="Poster" className="w-full rounded-xl shadow-md mb-6 border border-gray-100" />
            ) : (
                <div className="w-full h-[400px] bg-gray-100 flex items-center justify-center rounded-xl mb-6">Generating...</div>
            )}

            <div className="flex gap-3 w-full">
                <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-text-main font-medium">Close</button>
                <button onClick={handleSave} className="flex-1 py-3 rounded-xl bg-primary text-white font-bold shadow-md shadow-primary/20">Save Image</button>
            </div>
        </div>
    </div>
  );
};

export default SharePoster;
