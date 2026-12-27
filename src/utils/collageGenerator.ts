import { PhotoItem } from '../types';

/**
 * Loads an image from URL with CORS handling and fallback support.
 */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => resolve(img);
    img.onerror = () => {
      // Retry without CORS for sources that do not support cross-origin loading.
      const retryImg = new Image();
      retryImg.onload = () => resolve(retryImg);
      retryImg.onerror = () => resolve(null);
      retryImg.src = src;
    };

    img.src = src;
  });
}

/**
 * Wraps text into as many lines as needed.
 * Unlike the previous implementation, this function never truncates text.
 * Returns the number of lines drawn.
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const normalizedText = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!normalizedText) return 0;

  const words = normalizedText.split(' ');
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;

    if (ctx.measureText(candidate).width <= maxWidth || !line) {
      // Break unusually long words instead of allowing them to overflow.
      if (ctx.measureText(candidate).width > maxWidth && !line) {
        let fragment = '';
        for (const character of word) {
          const nextFragment = fragment + character;
          if (ctx.measureText(nextFragment).width > maxWidth && fragment) {
            lines.push(fragment);
            fragment = character;
          } else {
            fragment = nextFragment;
          }
        }
        line = fragment;
      } else {
        line = candidate;
      }
    } else {
      lines.push(line);
      line = word;
    }
  }

  if (line) lines.push(line);

  lines.forEach((lineText, index) => {
    ctx.fillText(lineText, x, y + index * lineHeight);
  });

  return lines.length;
}

/**
 * Calculates how many lines a text will occupy using the current canvas font.
 */
function measureWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): number {
  const normalizedText = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!normalizedText) return 0;

  const words = normalizedText.split(' ');
  let lines = 0;
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;

    if (ctx.measureText(candidate).width <= maxWidth || !line) {
      if (ctx.measureText(candidate).width > maxWidth && !line) {
        // Estimate wrapped fragments for a single exceptionally long word.
        let fragment = '';
        for (const character of word) {
          const nextFragment = fragment + character;
          if (ctx.measureText(nextFragment).width > maxWidth && fragment) {
            lines++;
            fragment = character;
          } else {
            fragment = nextFragment;
          }
        }
        line = fragment;
      } else {
        line = candidate;
      }
    } else {
      lines++;
      line = word;
    }
  }

  if (line) lines++;
  return lines;
}

/**
 * Draws an image using cover sizing inside a rounded bounding box.
 */
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number = 4
) {
  ctx.save();
  ctx.beginPath();

  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.rect(x, y, w, h);
  }

  ctx.clip();

  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sw = img.width;
  let sh = img.height;
  let sx = 0;
  let sy = 0;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

/**
 * Draws a rounded rectangle with a fallback for older canvas implementations.
 */
function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();

  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, width, height, radius);
  } else {
    ctx.rect(x, y, width, height);
  }
}

/**
 * Generates a high-resolution Polaroid scrapbook collage.
 * Each card grows according to its caption and metadata, so no text is cut off.
 */
export async function generateCollageBlob(
  photos: PhotoItem[],
  daysTogether: number = 365
): Promise<Blob | null> {
  const validPhotos = photos ?? [];
  const cols = 2;
  const rows = Math.max(1, Math.ceil(validPhotos.length / cols));

  const canvasWidth = 1440;
  const headerHeight = 260;
  const footerHeight = 160;
  const rowGap = 34;

  const cardWidth = 600;
  const photoPad = 20;
  const photoW = cardWidth - photoPad * 2;
  const photoH = 340;

  const captionFont = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
  const captionLineHeight = 29;
  const metaFont = 'bold 15px "Plus Jakarta Sans", system-ui, sans-serif';
  const metaLineHeight = 22;

  // Load every image in parallel.
  const loadedImages = await Promise.all(
    validPhotos.map(async (photo) => ({
      photo,
      img: await loadImage(photo.imageUrl),
    }))
  );

  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) return null;

  const textWidth = photoW - 12;
  const cardLayouts = loadedImages.map(({ photo }) => {
    measureCtx.font = captionFont;
    const captionLines = measureWrappedText(measureCtx, photo.caption || '', textWidth);

    const meta = [photo.location, photo.date].filter(Boolean).join(' • ');
    measureCtx.font = metaFont;
    const metaLines = meta ? measureWrappedText(measureCtx, meta, textWidth) : 0;

    const captionHeight = captionLines > 0
      ? captionLines * captionLineHeight
      : 0;
    const metaHeight = metaLines > 0
      ? 14 + metaLines * metaLineHeight
      : 0;

    const topPadding = 20;
    const bottomPadding = 22;
    const gapAfterPhoto = 30;
    const gapBeforeMeta = metaLines > 0 ? 8 : 0;

    const cardHeight =
      topPadding +
      photoH +
      gapAfterPhoto +
      captionHeight +
      gapBeforeMeta +
      metaHeight +
      bottomPadding;

    return {
      photo,
      captionLines,
      meta,
      metaLines,
      cardHeight: Math.max(470, cardHeight),
    };
  });

  // Each row uses the height of its tallest card.
  const rowHeights = Array.from({ length: rows }, (_, rowIndex) => {
    const first = cardLayouts[rowIndex * cols]?.cardHeight ?? 470;
    const second = cardLayouts[rowIndex * cols + 1]?.cardHeight ?? 470;
    return Math.max(first, second);
  });

  const contentHeight = rowHeights.reduce((total, height) => total + height, 0);
  const canvasHeight =
    headerHeight +
    contentHeight +
    Math.max(0, rows - 1) * rowGap +
    footerHeight;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  // 1. Romantic textured background.
  const bgGrad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
  bgGrad.addColorStop(0, '#fffbfb');
  bgGrad.addColorStop(0.35, '#fff1f4');
  bgGrad.addColorStop(0.7, '#fff5f7');
  bgGrad.addColorStop(1, '#fef2f2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Decorative double border.
  ctx.strokeStyle = 'rgba(251, 113, 133, 0.25)';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, canvasWidth - 56, canvasHeight - 56);

  ctx.strokeStyle = 'rgba(251, 113, 133, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, canvasWidth - 72, canvasHeight - 72);

  // 2. Header.
  ctx.save();
  ctx.textAlign = 'center';

  ctx.fillStyle = '#f43f5e';
  ctx.font = 'bold 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `♥ 1 Year • ${daysTogether} Days of Our Story ♥`,
    canvasWidth / 2,
    85
  );

  ctx.fillStyle = '#1c1917';
  ctx.font = 'bold 54px "Playfair Display", Georgia, serif';
  ctx.fillText(
    'Our 1 Year Anniversary Memories',
    canvasWidth / 2,
    155
  );

  ctx.fillStyle = '#57534e';
  ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'From that first shy hello to 365 days of unconditional love and laughter',
    canvasWidth / 2,
    205
  );
  ctx.restore();

  // 3. Draw Polaroid cards using dynamically calculated row positions.
  const colWidth = canvasWidth / 2;
  let currentRowY = headerHeight;

  loadedImages.forEach(({ photo, img }, index) => {
    const colIndex = index % cols;
    const rowIndex = Math.floor(index / cols);
    const layout = cardLayouts[index];

    const centerX = colIndex === 0 ? colWidth * 0.52 : colWidth * 1.48;
    const centerY = currentRowY + rowHeights[rowIndex] / 2;

    const cardHeight = layout.cardHeight;
    const rotDeg = photo.rotation || (index % 2 === 0 ? -1.8 : 2.2);
    const rotRad = (rotDeg * Math.PI) / 180;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotRad);

    // Polaroid shadow and base.
    ctx.shadowColor = 'rgba(28, 25, 23, 0.14)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 12;

    ctx.fillStyle = '#ffffff';
    roundedRect(ctx, -cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 14);
    ctx.fill();

    ctx.shadowColor = 'transparent';

    ctx.strokeStyle = 'rgba(231, 229, 228, 0.8)';
    ctx.lineWidth = 1;
    roundedRect(ctx, -cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 14);
    ctx.stroke();

    // Photo frame.
    const photoX = -cardWidth / 2 + photoPad;
    const photoY = -cardHeight / 2 + photoPad;

    if (img) {
      drawImageCover(ctx, img, photoX, photoY, photoW, photoH, 8);
    } else {
      const placeholderGrad = ctx.createLinearGradient(
        photoX,
        photoY,
        photoX + photoW,
        photoY + photoH
      );
      placeholderGrad.addColorStop(0, '#fecdd3');
      placeholderGrad.addColorStop(1, '#fda4af');

      ctx.fillStyle = placeholderGrad;
      roundedRect(ctx, photoX, photoY, photoW, photoH, 8);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.font = 'bold 36px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('♥ Memory Captured ♥', 0, photoY + photoH / 2);
    }

    // Washi tape.
    ctx.fillStyle = index % 2 === 0
      ? 'rgba(251, 113, 133, 0.45)'
      : 'rgba(245, 158, 11, 0.4)';
    ctx.fillRect(-50, -cardHeight / 2 - 8, 100, 24);

    // Full caption: no max-line limit and no ellipsis.
    const textX = photoX + 6;
    const textY = photoY + photoH + 34;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#292524';
    ctx.font = captionFont;
    const actualCaptionLines = wrapText(
      ctx,
      photo.caption || '',
      textX,
      textY,
      textWidth,
      captionLineHeight
    );

    // Date and location are also wrapped instead of being cut off.
    if (layout.meta) {
      const metaY = textY +
        actualCaptionLines * captionLineHeight +
        (actualCaptionLines > 0 ? 14 : 0);

      ctx.fillStyle = '#e11d48';
      ctx.font = metaFont;
      wrapText(
        ctx,
        layout.meta,
        textX,
        metaY,
        textWidth,
        metaLineHeight
      );
    }

    ctx.restore();

    // Advance after the second card in each row.
    if (colIndex === cols - 1 || index === loadedImages.length - 1) {
      currentRowY += rowHeights[rowIndex] + rowGap;
    }
  });

  // 4. Footer.
  ctx.save();
  ctx.textAlign = 'center';

  ctx.fillStyle = '#e11d48';
  ctx.font = 'bold 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Forever & Always, 1 Year Anniversary Keepsake ✨',
    canvasWidth / 2,
    canvasHeight - 75
  );

  ctx.fillStyle = '#78716c';
  ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Afsal & Mujianti • 365 Days and a Lifetime More to Go 💕',
    canvasWidth / 2,
    canvasHeight - 40
  );
  ctx.restore();

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => resolve(blob),
      'image/jpeg',
      0.95
    );
  });
}

/**
 * Saves the generated collage on mobile or desktop.
 */
export async function downloadCollageImage(
  photos: PhotoItem[],
  daysTogether: number = 365
): Promise<boolean> {
  const blob = await generateCollageBlob(photos, daysTogether);
  if (!blob) return false;

  const fileName = 'our_1_year_anniversary_collage.jpg';
  const file = new File([blob], fileName, { type: 'image/jpeg' });

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (
    isMobile &&
    navigator.canShare &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title: 'Our 1 Year Anniversary Collage 💕',
        text: 'Kolase foto kenangan 1 tahun perjalanan cinta kita berdua! 💌',
      });
      return true;
    } catch (err: any) {
      if (err?.name === 'AbortError') return false;
      // Fall through to standard download if sharing fails.
    }
  }

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  return true;
}
