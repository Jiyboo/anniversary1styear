import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Download,
  Sparkles,
  Heart,
  Check,
  Loader2,
  Palette,
  Type,
  AlertCircle,
} from 'lucide-react';

import { toPng, getFontEmbedCSS } from 'html-to-image';
import { romanticAudio } from '../utils/audio';
import { PaperStyleId, FontStyleId } from '../types';

/* =========================================================
   CONFIGURATION
========================================================= */

const EXPORT_WIDTH = 720;
const EXPORT_PIXEL_RATIO = 2.5;

/* =========================================================
   PAPER THEMES
========================================================= */

export interface PaperTheme {
  id: PaperStyleId;
  name: string;
  subtitle: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  headingClass: string;
  accentClass: string;
  ornament: string;
  sealColor: string;
  bgColorCode: string;
}

export const PAPER_THEMES: PaperTheme[] = [
  {
    id: 'parchment',
    name: 'Perkamen Klasik',
    subtitle: 'Emas antik dan ornamen klasik',
    bgClass: 'bg-[#faf3e8]',
    borderClass:
      'border-2 border-[#d4af37]/60 shadow-[0_10px_35px_rgba(180,83,9,0.12)]',
    textClass: 'text-[#451a03]',
    headingClass: 'text-[#78350f]',
    accentClass: 'text-[#b45309]',
    ornament: '⚜️',
    sealColor:
      'bg-gradient-to-br from-amber-700 to-amber-900 text-amber-100 border-amber-500',
    bgColorCode: '#faf3e8',
  },
  {
    id: 'floral',
    name: 'Kertas Floral',
    subtitle: 'Merah muda dan ornamen bunga',
    bgClass: 'bg-[#fff1f2]',
    borderClass:
      'border-2 border-rose-300/80 shadow-[0_10px_35px_rgba(244,63,94,0.14)]',
    textClass: 'text-[#4c0519]',
    headingClass: 'text-[#9f1239]',
    accentClass: 'text-[#e11d48]',
    ornament: '🌸',
    sealColor:
      'bg-gradient-to-br from-rose-600 to-pink-700 text-rose-100 border-rose-300',
    bgColorCode: '#fff1f2',
  },
  {
    id: 'minimal',
    name: 'Minimalis Modern',
    subtitle: 'Warna gading dan huruf elegan',
    bgClass: 'bg-[#fafaf9]',
    borderClass:
      'border-2 border-stone-300/80 shadow-[0_10px_35px_rgba(0,0,0,0.07)]',
    textClass: 'text-[#1c1917]',
    headingClass: 'text-[#292524]',
    accentClass: 'text-[#78716c]',
    ornament: '💌',
    sealColor:
      'bg-gradient-to-br from-stone-800 to-stone-900 text-stone-100 border-stone-400',
    bgColorCode: '#fafaf9',
  },
  {
    id: 'midnight',
    name: 'Malam Berbintang',
    subtitle: 'Biru malam dan aksen keemasan',
    bgClass: 'bg-[#0f172a]',
    borderClass:
      'border-2 border-amber-400/50 shadow-[0_10px_35px_rgba(15,23,42,0.4)]',
    textClass: 'text-[#f1f5f9]',
    headingClass: 'text-[#fde047]',
    accentClass: 'text-[#fbbf24]',
    ornament: '✨',
    sealColor:
      'bg-gradient-to-br from-amber-500 to-yellow-600 text-slate-900 border-amber-300 font-bold',
    bgColorCode: '#0f172a',
  },
];

/* =========================================================
   FONT CONFIGURATION
========================================================= */

export interface FontChoice {
  id: FontStyleId;
  name: string;
  category: string;
  fontFamily: string;
  bodyStyle: string;
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
}

export const FONT_CHOICES: FontChoice[] = [
  {
    id: 'dancing-script',
    name: 'Dancing Script',
    category: 'Tulisan Romantis',
    fontFamily: '"Dancing Script", cursive',
    bodyStyle: '',
    fontSize: '26px',
    lineHeight: '1.8',
    fontWeight: 600,
  },
  {
    id: 'shadows-into-light',
    name: 'Shadows Into Light',
    category: 'Catatan Manis',
    fontFamily: '"Shadows Into Light", cursive',
    bodyStyle: '',
    fontSize: '23px',
    lineHeight: '1.85',
    fontWeight: 400,
  },
  {
    id: 'caveat',
    name: 'Caveat',
    category: 'Jurnal Hangat',
    fontFamily: '"Caveat", cursive',
    bodyStyle: '',
    fontSize: '29px',
    lineHeight: '1.65',
    fontWeight: 600,
  },
  {
    id: 'playfair',
    name: 'Playfair Display',
    category: 'Serif Elegan',
    fontFamily: '"Playfair Display", serif',
    bodyStyle: '',
    fontSize: '18px',
    lineHeight: '1.85',
    fontWeight: 400,
  },
  {
    id: 'garamond',
    name: 'Cormorant Garamond',
    category: 'Garamond Puitis',
    fontFamily: '"Cormorant Garamond", serif',
    bodyStyle: '',
    fontSize: '22px',
    lineHeight: '1.8',
    fontWeight: 500,
  },
  {
    id: 'great-vibes',
    name: 'Great Vibes',
    category: 'Kaligrafi Formal',
    fontFamily: '"Great Vibes", cursive',
    bodyStyle: '',
    fontSize: '29px',
    lineHeight: '1.9',
    fontWeight: 400,
  },
];

/* =========================================================
   COMPONENT PROPS
========================================================= */

interface DownloadLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipientName: string;
  senderSignature: string;
  letterTitle: string;
  letterGreeting?: string;
  paragraphs: string[];

  letterAnniversaryBlessingTitle?: string;
  letterAnniversaryBlessingSubtitle?: string;

  letterBirthdayBlessingTitle?: string;
  letterBirthdayBlessingSubtitle?: string;

  letterSignOffLabel?: string;

  currentPaperTheme: PaperStyleId;
  currentFontStyle: FontStyleId;

  onUpdateTheme: (
    paper: PaperStyleId,
    font: FontStyleId
  ) => void;
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export const DownloadLetterModal: React.FC<
  DownloadLetterModalProps
> = ({
  isOpen,
  onClose,
  recipientName,
  senderSignature,
  letterTitle,
  letterGreeting,
  paragraphs,

  letterAnniversaryBlessingTitle,
  letterAnniversaryBlessingSubtitle,

  letterBirthdayBlessingTitle,
  letterBirthdayBlessingSubtitle,

  letterSignOffLabel = 'Dengan cinta yang selalu kujaga,',

  currentPaperTheme,
  currentFontStyle,
  onUpdateTheme,
}) => {
  const letterRef = useRef<HTMLDivElement>(null);

  const [selectedPaper, setSelectedPaper] =
    useState<PaperStyleId>(currentPaperTheme);

  const [selectedFont, setSelectedFont] =
    useState<FontStyleId>(currentFontStyle);

  const [includeWaxSeal, setIncludeWaxSeal] =
    useState<boolean>(true);

  const [isGenerating, setIsGenerating] =
    useState<boolean>(false);

  const [downloadSuccess, setDownloadSuccess] =
    useState<string | null>(null);

  const [downloadError, setDownloadError] =
    useState<string | null>(null);

  /* =======================================================
     SYNC SETTINGS
  ======================================================= */

  useEffect(() => {
    setSelectedPaper(currentPaperTheme);
    setSelectedFont(currentFontStyle);
  }, [currentPaperTheme, currentFontStyle]);

  /* =======================================================
     SELECTED THEME AND FONT
  ======================================================= */

  const currentPaper =
    PAPER_THEMES.find((p) => p.id === selectedPaper) ||
    PAPER_THEMES[0];

  const currentFont =
    FONT_CHOICES.find((f) => f.id === selectedFont) ||
    FONT_CHOICES[0];

  /* =======================================================
     FONT STYLE
  ======================================================= */

  const selectedFontStyle: React.CSSProperties = {
    fontFamily: currentFont.fontFamily,
    fontSize: currentFont.fontSize,
    lineHeight: currentFont.lineHeight,
    fontWeight: currentFont.fontWeight,
    fontStyle: 'normal',
    fontSynthesis: 'none',
    WebkitFontSmoothing: 'antialiased',
    textRendering: 'geometricPrecision',
  };

  /* =======================================================
     SELECT PAPER
  ======================================================= */

  const handleSelectPaper = (paperId: PaperStyleId) => {
    romanticAudio.playButtonClick();

    setSelectedPaper(paperId);

    onUpdateTheme(paperId, selectedFont);
  };

  /* =======================================================
     SELECT FONT
  ======================================================= */

  const handleSelectFont = (fontId: FontStyleId) => {
    romanticAudio.playButtonClick();

    setSelectedFont(fontId);

    onUpdateTheme(selectedPaper, fontId);
  };

  /* =======================================================
     LOAD SELECTED FONT BEFORE EXPORT
  ======================================================= */

  const ensureFontLoaded = async () => {
    if (!document.fonts) {
      throw new Error(
        'Peramban tidak mendukung pemuatan jenis huruf.'
      );
    }

    const fontFace = `${currentFont.fontWeight} ${currentFont.fontSize} ${currentFont.fontFamily}`;

    // Request the selected font explicitly.
    await document.fonts.load(fontFace);

    // Wait for all pending fonts.
    await document.fonts.ready;

    // Verify that the browser recognizes the selected font.
    if (!document.fonts.check(fontFace)) {
      throw new Error(
        `Jenis huruf ${currentFont.name} tidak dapat dimuat.`
      );
    }
  };

  /* =======================================================
     DOWNLOAD PNG
  ======================================================= */

  const handleDownloadPNG = async () => {
    const element = letterRef.current;

    if (!element || isGenerating) return;

    setIsGenerating(true);
    setDownloadError(null);
    setDownloadSuccess(null);

    romanticAudio.playButtonClick();

    try {
      // 1. Load the exact font selected by the user.
      await ensureFontLoaded();

      // 2. Allow the browser to finish rendering.
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });

      // 3. Calculate the complete content dimensions.
      // Ambil tinggi seluruh isi, bukan hanya tinggi area yang sedang terlihat.
      // Tambahan beberapa piksel mencegah baris terakhir terpotong saat dirender.
      const exportHeight = Math.ceil(
        Math.max(
          element.scrollHeight,
          element.offsetHeight,
          element.getBoundingClientRect().height
        ) + 12
      );

      // 4. Embed the actual font files into the PNG.
      const fontEmbedCSS = await getFontEmbedCSS(element);

      if (!fontEmbedCSS) {
        console.warn(
          'Gaya huruf belum berhasil disematkan. Periksa konfigurasi Google Fonts.'
        );
      }

      // 5. Generate high-resolution PNG.
      const dataUrl = await toPng(element, {
        width: EXPORT_WIDTH,
        height: exportHeight,

        pixelRatio: EXPORT_PIXEL_RATIO,

        backgroundColor: currentPaper.bgColorCode,

        cacheBust: true,

        skipFonts: false,

        fontEmbedCSS,

        includeQueryParams: true,

        style: {
          width: `${EXPORT_WIDTH}px`,
          minWidth: `${EXPORT_WIDTH}px`,
          maxWidth: `${EXPORT_WIDTH}px`,

          height: `${exportHeight}px`,

          margin: '0',
          padding: '40px',

          boxSizing: 'border-box',

          transform: 'none',
          borderRadius: '16px',

          overflow: 'visible',
          maxHeight: 'none',
          minHeight: `${exportHeight}px`,
          display: 'block',

          fontFamily: currentFont.fontFamily,
        },
      });

      // 6. Create download link.
      const link = document.createElement('a');

      const safeName = recipientName
        .trim()
        .replace(/[^\w\-]+/g, '-')
        .replace(/-+/g, '-');

      link.href = dataUrl;

      link.download = `JIAF-Surat-${safeName || 'Kenangan'}.png`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 7. Success notification.
      romanticAudio.playConfettiPop();

      setDownloadSuccess(
        'Surat berhasil disimpan dengan kualitas tinggi!'
      );

      window.setTimeout(() => {
        setDownloadSuccess(null);
      }, 5000);

    } catch (error) {
      console.error(
        'Gagal membuat gambar surat:',
        error
      );

      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan yang tidak diketahui.';

      setDownloadError(
        `Gagal membuat gambar: ${errorMessage}`
      );

    } finally {
      setIsGenerating(false);
    }
  };

  /* =======================================================
     CLOSE MODAL
  ======================================================= */

  const handleClose = () => {
    romanticAudio.playButtonClick();
    onClose();
  };

  if (!isOpen) return null;

  /* =======================================================
     CONTENT
  ======================================================= */

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-md overflow-y-auto animate-fade-in">

      <div className="relative bg-white rounded-3xl p-4 sm:p-7 max-w-4xl w-full shadow-2xl border border-rose-100 flex flex-col my-auto h-[94vh] max-h-[94vh] overflow-hidden">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200/80 shrink-0">

          <div className="flex items-center gap-2.5">

            <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-serif-display text-lg sm:text-xl font-bold text-stone-800">
                Studio Surat Kenangan 💌
              </h3>

              <p className="text-xs text-stone-500">
                Atur tampilan kertas dan jenis tulisan, lalu simpan suratmu dalam kualitas tinggi.
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

        </div>

        {/* =================================================
            CUSTOMIZATION
        ================================================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 shrink-0 bg-stone-50/90 p-3 rounded-2xl border border-stone-200/70">

          {/* PAPER SELECTOR */}

          <div>

            <label className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-rose-500" />
              <span>1. Gaya Kertas Surat</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">

              {PAPER_THEMES.map((theme) => {
                const isSelected =
                  selectedPaper === theme.id;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() =>
                      handleSelectPaper(theme.id)
                    }
                    className={`flex flex-col items-center p-2 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/80 shadow-sm ring-2 ring-rose-300'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <span className="text-base mb-0.5">
                      {theme.ornament}
                    </span>

                    <span className="text-[11px] font-bold text-stone-800 truncate w-full">
                      {theme.name}
                    </span>

                    <span className="text-[9px] text-stone-500 truncate w-full">
                      {theme.subtitle.split('&')[0]}
                    </span>
                  </button>
                );
              })}

            </div>
          </div>

          {/* FONT SELECTOR */}

          <div>

            <label className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-rose-500" />
              <span>2. Jenis dan Gaya Tulisan</span>
            </label>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">

              {FONT_CHOICES.map((font) => {
                const isSelected =
                  selectedFont === font.id;

                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() =>
                      handleSelectFont(font.id)
                    }
                    className={`flex flex-col items-center p-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/80 shadow-sm ring-2 ring-rose-300'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <span
                      style={{
                        fontFamily: font.fontFamily,
                        fontWeight: font.fontWeight,
                      }}
                      className="text-base text-rose-600 mb-0.5"
                    >
                      Aa
                    </span>

                    <span className="text-[10px] font-bold text-stone-800 truncate w-full">
                      {font.name.split(' ')[0]}
                    </span>

                    <span className="text-[8px] text-stone-500 truncate w-full">
                      {font.category.split(' ')[0]}
                    </span>
                  </button>
                );
              })}

            </div>

          </div>

        </div>

        {/* =================================================
            OPTIONS
        ================================================= */}

        <div className="flex items-center justify-between mb-2.5 px-1 text-xs text-stone-600 shrink-0">

          <label className="flex items-center gap-2 cursor-pointer select-none">

            <input
              type="checkbox"
              checked={includeWaxSeal}
              onChange={(e) => {
                romanticAudio.playButtonClick();
                setIncludeWaxSeal(e.target.checked);
              }}
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-400 border-stone-300"
            />

            <span className="font-semibold text-stone-700">
              Sertakan Segel Lilin
            </span>

          </label>

          <span className="text-[11px] text-stone-400 italic hidden sm:inline">
            Jenis tulisan disematkan saat diunduh
          </span>

        </div>

        {/* =================================================
            LIVE PREVIEW
        ================================================= */}

        <div className="flex-1 min-h-0 overflow-auto p-2 sm:p-4 bg-stone-100 rounded-2xl border border-stone-200/80 mb-3 shadow-inner">

          <div
            className="mx-auto"
            style={{
              width: `${EXPORT_WIDTH}px`,
              minWidth: `${EXPORT_WIDTH}px`,
            }}
          >

            <div
              id="downloadable-letter-sheet"
              ref={letterRef}
              className={`relative p-10 rounded-2xl ${currentPaper.bgClass} ${currentPaper.borderClass} ${currentPaper.textClass}`}
              style={{
                width: `${EXPORT_WIDTH}px`,
                minWidth: `${EXPORT_WIDTH}px`,
                boxSizing: 'border-box',
                overflow: 'visible',
                fontFamily: currentFont.fontFamily,
              }}
            >

              {/* CORNER DECORATIONS */}

              <div className="absolute top-3 left-3 text-xs opacity-60 pointer-events-none select-none">
                ✦
              </div>

              <div className="absolute top-3 right-3 text-xs opacity-60 pointer-events-none select-none">
                ✦
              </div>

              <div className="absolute bottom-3 left-3 text-xs opacity-60 pointer-events-none select-none">
                ✦
              </div>

              <div className="absolute bottom-3 right-3 text-xs opacity-60 pointer-events-none select-none">
                ✦
              </div>

              {/* LETTER HEADER */}

              <div className="text-center mb-6 pb-4 border-b border-stone-400/30">

                <div className="text-lg mb-1">
                  {currentPaper.ornament}
                </div>

                <h2
                  className={`font-serif-display text-2xl sm:text-3xl font-bold tracking-tight ${currentPaper.headingClass}`}
                >
                  {letterTitle}
                </h2>

                <p
                  className={`text-xs sm:text-sm uppercase tracking-widest mt-1 opacity-75 ${currentPaper.accentClass}`}
                >
                  Surat Anniversary JIAF
                </p>

              </div>

              {/* RECIPIENT GREETING */}

              <div
                className="mb-5"
                style={{
                  ...selectedFontStyle,
                  fontWeight: 700,
                }}
              >
                {letterGreeting ||
                  `Untuk ${recipientName} tersayang,`}
              </div>

              {/* LETTER BODY */}

              <div
                className="space-y-4"
                style={{
                  ...selectedFontStyle,
                  width: '100%',
                  overflowWrap: 'break-word',
                  wordBreak: 'normal',
                }}
              >

                {paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="indent-6"
                    style={{
                      ...selectedFontStyle,
                      margin: 0,
                      marginBottom: '18px',
                      textAlign: 'left',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {paragraph}
                  </p>
                ))}

              </div>

              {/* ANNIVERSARY BLESSING */}

              <div className="my-7 pt-5 pb-3 border-t border-stone-400/30 text-center">

                <p
                  className={`text-xl sm:text-2xl font-bold ${currentPaper.headingClass}`}
                  style={{
                    ...selectedFontStyle,
                    fontWeight: 700,
                    overflowWrap: 'break-word',
                    whiteSpace: 'normal',
                  }}
                >
                  {letterAnniversaryBlessingTitle ||
                    letterBirthdayBlessingTitle ||
                    `Selamat Anniversary Pertama, ${recipientName}! 🥂✨`}
                </p>

                <p
                  className="mt-2 opacity-80"
                  style={{
                    ...selectedFontStyle,
                    fontSize: '15px',
                    fontWeight: 400,
                    fontStyle: 'italic',
                  }}
                >
                  {letterAnniversaryBlessingSubtitle ||
                    letterBirthdayBlessingSubtitle ||
                    "Untuk 365 hari penuh cinta, dan tahun-tahun indah yang masih menanti kita."}
                </p>

              </div>

              {/* SIGNATURE AND WAX SEAL */}

              <div className="flex items-end justify-between mt-6 pt-3 gap-4">

                <div className="min-w-0">

                  <p className="text-xs sm:text-sm uppercase tracking-wider opacity-70">
                    {letterSignOffLabel}
                  </p>

                  <p
                    className="mt-2"
                    style={{
                      fontFamily: currentFont.fontFamily,
                      fontSize: '38px',
                      fontWeight: currentFont.fontWeight,
                      lineHeight: 1.4,
                      overflowWrap: 'break-word',
                    }}
                  >
                    {senderSignature}
                  </p>

                </div>

                {/* WAX SEAL */}

                {includeWaxSeal && (
                  <div
                    className={`w-16 h-16 shrink-0 rounded-full flex flex-col items-center justify-center border-2 shadow-lg ${currentPaper.sealColor} rotate-[-6deg] select-none`}
                  >
                    <Heart className="w-5 h-5 fill-current" />

                    <span className="text-[8px] uppercase tracking-widest font-bold mt-0.5">
                      Selamanya
                    </span>
                  </div>
                )}

              </div>

              {/* FOOTER */}

              <div className="text-center mt-8 pt-3 border-t border-stone-400/20 text-[10px] opacity-60">
                Kenangan JIAF • Ditulis dengan sepenuh hati
              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            FOOTER ACTIONS
        ================================================= */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 shrink-0 border-t border-stone-100">

          {/* STATUS */}

          <div className="text-xs text-stone-500 flex items-center gap-1.5 min-w-0">

            {downloadSuccess ? (
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <Check className="w-4 h-4 shrink-0" />
                {downloadSuccess}
              </span>
            ) : downloadError ? (
              <span className="text-rose-600 font-medium flex items-center gap-1">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {downloadError}
              </span>
            ) : (
              <span>
                PNG resolusi tinggi • Jenis tulisan disematkan • Lebar kertas 720 px
              </span>
            )}

          </div>

          {/* DOWNLOAD BUTTON */}

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">

            <button
              type="button"
              id="download-letter-png-button"
              onClick={handleDownloadPNG}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white text-sm font-bold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
            >

              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />

                  <span>
                    Sedang menyiapkan surat...
                  </span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-white" />

                  <span>
                    Unduh Surat sebagai Gambar (PNG) 💌
                  </span>
                </>
              )}

            </button>

          </div>

        </div>

      </div>

    </div>
  );
};