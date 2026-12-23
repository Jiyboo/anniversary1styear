
import React, { useState, useRef, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

interface ScreenQuestionProps {
  recipientName: string;
  questionTitle?: string;
  questionSubtitleInitial?: string;
  questionSubtitleDodge?: string;
  questionYesText?: string;
  questionNoTexts?: string[];
  onAnswerYes: () => void;
}

export const ScreenQuestion: React.FC<ScreenQuestionProps> = ({
  recipientName,
  questionTitle = 'Apakah kamu menyayangiku? ❤️',
  questionSubtitleInitial,
  questionSubtitleDodge = 'Jauh di dalam hatimu, kamu tahu hanya ada satu jawaban yang tepat! 💕',
  questionYesText = 'TENTU! AKU PILIH KAMU! 🥰',
  questionNoTexts = [
    'Tidak 🙈',
    'Kamu yakin? 🥺',
    'Coba pikirkan lagi! 😜',
    'Terlalu lambat! 🏃‍♂️',
    'Usaha yang bagus! ✨',
    'Ups, tombol Tidak tidak ditemukan 💫',
    'Tidak bisa disentuh! 🎶',
    'Tekan tombol Ya saja! 🥰',
  ],
  onAnswerYes,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const [dodgeCount, setDodgeCount] = useState<number>(0);
  const [noPosition, setNoPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const playfulNoTexts = questionNoTexts;

  // Memindahkan tombol TIDAK ke posisi acak di layar
  const dodgeNoButton = () => {
    const padding = 16;

    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;

    const btn = noBtnRef.current;

    const btnWidth = btn?.offsetWidth || 160;
    const btnHeight = btn?.offsetHeight || 54;

    const maxX = Math.max(padding, viewportW - btnWidth - padding);
    const maxY = Math.max(padding, viewportH - btnHeight - padding);

    const nextX =
      Math.floor(Math.random() * (maxX - padding + 1)) + padding;

    const nextY =
      Math.floor(Math.random() * (maxY - padding + 1)) + padding;

    setNoPosition({
      x: nextX,
      y: nextY,
    });

    setDodgeCount((prev) => prev + 1);

    romanticAudio.playDodgeSqueak();
  };

  // Mendeteksi kursor yang mendekati tombol TIDAK
  useEffect(() => {
    let lastDodgeTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!noBtnRef.current) return;

      const btnRect = noBtnRef.current.getBoundingClientRect();

      const btnCenterX = btnRect.left + btnRect.width / 2;
      const btnCenterY = btnRect.top + btnRect.height / 2;

      const dist = Math.hypot(
        e.clientX - btnCenterX,
        e.clientY - btnCenterY
      );

      const now = Date.now();

      // Mencegah tombol berpindah terlalu sering
      if (dist < 90 && now - lastDodgeTime > 400) {
        lastDodgeTime = now;
        dodgeNoButton();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Menyesuaikan posisi tombol ketika ukuran layar berubah
  useEffect(() => {
    const handleResize = () => {
      if (!noPosition || !noBtnRef.current) return;

      const padding = 16;
      const btn = noBtnRef.current;

      const maxX = Math.max(
        padding,
        window.innerWidth - btn.offsetWidth - padding
      );

      const maxY = Math.max(
        padding,
        window.innerHeight - btn.offsetHeight - padding
      );

      setNoPosition((prev) =>
        prev
          ? {
              x: Math.min(prev.x, maxX),
              y: Math.min(prev.y, maxY),
            }
          : null
      );
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [noPosition]);

  const currentNoText =
    playfulNoTexts[
      Math.min(dodgeCount, playfulNoTexts.length - 1)
    ];

  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-8 select-none">

      <div
        ref={containerRef}
        className="
          relative w-full max-w-2xl
          min-h-[460px] sm:min-h-[500px]
          card-glass rounded-3xl
          p-5 sm:p-10
          shadow-2xl border border-rose-100
          flex flex-col items-center justify-center
          text-center overflow-hidden
          box-border
        "
      >

        {/* Ilustrasi emoji animasi */}
        <div className="relative mb-6 shrink-0">
          <div className="
            w-24 h-24 sm:w-28 sm:h-28
            rounded-full bg-rose-100/80
            border-2 border-rose-200
            flex items-center justify-center
            text-5xl sm:text-6xl
            shadow-inner animate-float-slow
          ">
            {dodgeCount === 0
              ? '🥺'
              : dodgeCount < 3
              ? '🥹'
              : dodgeCount < 6
              ? '🤭'
              : '🥰'}
          </div>

          <span className="absolute -top-1 -right-1 text-2xl animate-spin-slow">
            ✨
          </span>
        </div>

        {/* Judul pertanyaan - Responsif dan dapat terdiri dari beberapa baris */}
        <h2
          className="
            w-full max-w-[680px]
            mx-auto mb-4
            font-serif-display
            text-2xl sm:text-3xl md:text-4xl
            font-bold text-stone-800
            tracking-tight
            leading-tight
            text-center
            whitespace-normal
            break-words
            [overflow-wrap:anywhere]
          "
        >
          {questionTitle}
        </h2>

        {/* Kalimat pendukung pertanyaan */}
        <p
          className="
            w-full max-w-md
            mx-auto mb-6
            text-stone-600
            font-medium
            text-sm sm:text-base
            leading-relaxed
            text-center
            break-words
          "
        >
          {dodgeCount === 0
            ? questionSubtitleInitial ||
              `Jawab dengan jujur ya, ${recipientName}... Hanya ada dua pilihan! 😉`
            : questionSubtitleDodge}
        </p>

        {/* Area tombol interaktif */}
        <div className="
          relative w-full min-h-36 sm:min-h-40
          flex flex-wrap items-center
          justify-center gap-4
        ">

          {/* Tombol YA */}
          <div className="relative z-10">
            <button
              id="question-yes-button"
              onClick={() => {
                romanticAudio.playButtonClick();
                onAnswerYes();
              }}
              style={{
                transform: `scale(${1 + Math.min(dodgeCount * 0.05, 0.35)})`,
              }}
              className="
                group relative
                flex items-center justify-center gap-2
                px-5 py-3.5
                sm:px-10 sm:py-4
                rounded-full font-bold
                text-sm sm:text-lg
                text-white
                bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600
                shadow-lg shadow-rose-300
                hover:shadow-rose-400
                hover:scale-105
                active:scale-95
                transition-all duration-300
                cursor-pointer
                max-w-full
              "
            >
              <Heart className="w-5 h-5 shrink-0 fill-white text-rose-100 animate-pulse" />

              <span className="break-words">
                {questionYesText}
              </span>

              <Sparkles className="w-4 h-4 shrink-0 text-amber-300 fill-amber-200" />
            </button>
          </div>

          {/* Tombol TIDAK yang selalu menghindar */}
          <button
            ref={noBtnRef}
            id="question-no-button"
            onMouseEnter={dodgeNoButton}
            onTouchStart={(e) => {
              e.preventDefault();
              dodgeNoButton();
            }}
            onClick={(e) => {
              e.preventDefault();
              dodgeNoButton();
            }}
            style={
              noPosition
                ? {
                    position: 'fixed',
                    left: `${noPosition.x}px`,
                    top: `${noPosition.y}px`,
                    zIndex: 9999,
                    transition:
                      'all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }
                : {
                    position: 'relative',
                  }
            }
            className="
              px-5 py-2.5 sm:px-6 sm:py-3
              rounded-full font-semibold
              text-sm sm:text-base
              text-stone-600
              bg-white/95
              border-2 border-rose-200
              shadow-xl hover:shadow-2xl
              cursor-pointer whitespace-nowrap
              shrink-0
            "
          >
            {currentNoText}
          </button>

        </div>
      </div>
    </div>
  );
};
