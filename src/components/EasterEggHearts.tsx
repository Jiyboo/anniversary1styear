import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Heart, Sparkles, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { romanticAudio } from '../utils/audio';

interface FloatingHeart {
  id: number;
  left: number;
  top: number;
  emoji: string;
  size: number;
  driftX: number;
  rotation: number;
  delay: number;
}

const HEART_EMOJIS = [
  '💖', '💕', '💗', '💓', '💞',
  '❤️', '✨', '🌸', '🌹', '💌', '🥰',
];

const HEART_COLORS = [
  '#f43f5e',
  '#ec4899',
  '#fb7185',
  '#fda4af',
  '#fbcfe8',
  '#fbbf24',
];

const SECRET_MESSAGE = {
  title: 'Ada Sesuatu dari Hatiku... ❤️',
  paragraphs: [
    'Sayangku Mujianti, kalau kamu menemukan kejutan kecil ini, berarti ada satu hal yang ingin aku sampaikan kepadamu.',
    'Dari sekian banyak orang yang bisa saja hadir dalam hidupku, aku bersyukur karena salah satu perjalanan terindah justru membawaku kepadamu.',
    'Terima kasih sudah hadir, sudah berbagi cerita, dan sudah menjadi seseorang yang begitu berarti bagiku. Kalau boleh meminta satu hal, aku ingin kita terus punya alasan untuk saling tersenyum, hari ini, besok, dan seterusnya.',
  ],
  closing: 'Aku sayang kamu, sayangku. Selalu ada tempat istimewa untukmu di hatiku. 💗',
};

export const EasterEggHearts: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);
  const [showSecretBanner, setShowSecretBanner] = useState(false);
  const [activeBurst, setActiveBurst] = useState<FloatingHeart[]>([]);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isUnlockedRef = useRef(false);

  // Membersihkan semua timer agar tidak terjadi memory leak.
  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const addTimer = useCallback(
    (callback: () => void, delay: number) => {
      const timer = setTimeout(callback, delay);
      timersRef.current.push(timer);
    },
    [],
  );

  // Membuat animasi hujan hati dengan posisi dan gerakan acak.
  const createHeartBurst = useCallback((): FloatingHeart[] => {
    return Array.from({ length: 48 }, (_, index) => ({
      id: index,
      left: Math.random() * 90 + 5,
      top: Math.random() * 75 + 15,
      emoji: HEART_EMOJIS[
        Math.floor(Math.random() * HEART_EMOJIS.length)
      ],
      size: Math.floor(Math.random() * 22) + 22,
      driftX: (Math.random() - 0.5) * 180,
      rotation: (Math.random() - 0.5) * 100,
      delay: Math.random() * 0.7,
    }));
  }, []);

  // Efek confetti dengan beberapa titik ledakan.
  const launchCelebration = useCallback(() => {
    const isReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (isReducedMotion) return;

    const duration = 1800;
    const animationEnd = Date.now() + duration;

    const defaults: confetti.Options = {
      spread: 100,
      startVelocity: 38,
      gravity: 0.9,
      ticks: 150,
      colors: HEART_COLORS,
      zIndex: 100,
    };

    confetti({
      ...defaults,
      particleCount: 65,
      origin: { x: 0.15, y: 0.35 },
    });

    confetti({
      ...defaults,
      particleCount: 85,
      origin: { x: 0.85, y: 0.35 },
    });

    confetti({
      ...defaults,
      particleCount: 55,
      spread: 130,
      origin: { x: 0.5, y: 0.5 },
    });

    const interval = setInterval(() => {
      const remaining = animationEnd - Date.now();

      if (remaining <= 0) {
        clearInterval(interval);
        return;
      }

      confetti({
        ...defaults,
        particleCount: 12,
        spread: 65,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.3,
        },
      });
    }, 350);

    addTimer(() => clearInterval(interval), duration + 100);
  }, [addTimer]);

  // Memainkan efek suara dengan aman.
  const playSecretSound = useCallback(() => {
    try {
      const result = romanticAudio.playEasterEggChime();

      if (result instanceof Promise) {
        void result.catch((error) => {
          console.warn('Easter egg audio could not play:', error);
        });
      }
    } catch (error) {
      console.warn('Easter egg audio error:', error);
    }
  }, []);

  // Menjalankan seluruh kejutan Easter Egg.
  const unlockEasterEgg = useCallback(() => {
    if (isUnlockedRef.current) return;

    isUnlockedRef.current = true;

    setClickCount(0);
    setShowSecretBanner(true);
    setActiveBurst(createHeartBurst());

    playSecretSound();
    launchCelebration();

    // Menghilangkan animasi hati setelah selesai.
    addTimer(() => {
      setActiveBurst([]);
    }, 4200);

    // Menutup pesan rahasia dan mengaktifkan kembali tombol.
    addTimer(() => {
      setShowSecretBanner(false);
      isUnlockedRef.current = false;
      setClickCount(0);
    }, 7500);
  }, [
    addTimer,
    createHeartBurst,
    launchCelebration,
    playSecretSound,
  ]);

  // Penghitungan tiga kali sentuhan.
  const handleHeartClick = useCallback(() => {
    if (isUnlockedRef.current) return;

    setClickCount((previousCount) => {
      const nextCount = previousCount + 1;

      if (nextCount >= 3) {
        unlockEasterEgg();
        return 0;
      }

      return nextCount;
    });
  }, [unlockEasterEgg]);

  // Menutup pesan rahasia tanpa mengganggu animasi.
  const handleCloseBanner = useCallback(() => {
    setShowSecretBanner(false);
  }, []);

  // Membersihkan timer ketika komponen dilepas.
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  return (
    <>
      {/* =====================================================
          1. SECRET HEART BUTTON
      ====================================================== */}

      <div className="fixed top-4 left-4 z-40 flex items-center gap-2">
        <button
          id="easter-egg-heart-button"
          type="button"
          onClick={handleHeartClick}
          disabled={showSecretBanner}
          title="Ada rahasia kecil di sini... ❤️"
          aria-label={`Buka kejutan rahasia, tekan ${3 - clickCount} kali lagi`}
          aria-describedby="easter-egg-hint"
          className={`
            group relative flex h-11 w-11
            items-center justify-center rounded-full
            border border-rose-200/90
            bg-white/85 shadow-md backdrop-blur-md
            transition-all duration-300
            hover:scale-110 hover:bg-rose-50
            hover:shadow-lg hover:shadow-rose-200/50
            active:scale-90
            disabled:cursor-default
            ${showSecretBanner ? 'opacity-60' : ''}
          `}
        >
          <Heart
            className={`
              h-5 w-5 transition-all duration-300
              ${
                clickCount === 0
                  ? 'text-rose-400 group-hover:fill-rose-200 group-hover:text-rose-600'
                  : clickCount === 1
                    ? 'animate-pulse fill-rose-300 text-rose-500'
                    : 'animate-bounce scale-125 fill-rose-500 text-rose-600'
              }
            `}
          />

          {clickCount > 0 && (
            <span
              className="
                absolute -right-1 -bottom-1
                flex h-5 w-5 items-center justify-center
                rounded-full border-2 border-white
                bg-rose-500 text-[10px] font-bold
                text-white shadow-sm
              "
            >
              {clickCount}
            </span>
          )}
        </button>

        {/* Petunjuk interaksi */}
        <div
          id="easter-egg-hint"
          aria-live="polite"
          className="pointer-events-none"
        >
          {clickCount === 1 && (
            <span
              className="
                animate-fade-in rounded-full
                border border-rose-100
                bg-white/90 px-3 py-1.5
                text-xs font-medium text-rose-500
                shadow-sm backdrop-blur-md
              "
            >
              Psst... sekali lagi, sayang ✨
            </span>
          )}

          {clickCount === 2 && (
            <span
              className="
                animate-bounce rounded-full
                border border-rose-200
                bg-white/95 px-3 py-1.5
                text-xs font-semibold text-rose-600
                shadow-sm backdrop-blur-md
              "
            >
              Satu sentuhan lagi! 💗
            </span>
          )}
        </div>
      </div>

      {/* =====================================================
          2. SECRET LOVE NOTE
      ====================================================== */}

      {showSecretBanner && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            overflow-y-auto bg-stone-950/30
            px-4 py-8 backdrop-blur-sm
            animate-in fade-in duration-500
          "
          role="presentation"
        >
          <article
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-love-title"
            className="
              relative my-auto w-full max-w-md
              overflow-hidden rounded-3xl
              border border-rose-200/80
              bg-gradient-to-br from-white via-rose-50 to-pink-100
              p-6 text-center shadow-2xl
              shadow-rose-900/20
              animate-in zoom-in-95 slide-in-from-bottom-4
              duration-500 sm:p-8
            "
          >
            {/* Dekorasi bagian atas */}
            <div
              className="
                absolute -right-12 -top-12
                h-32 w-32 rounded-full
                bg-rose-200/30 blur-2xl
              "
            />

            <div
              className="
                absolute -bottom-12 -left-12
                h-32 w-32 rounded-full
                bg-pink-300/30 blur-2xl
              "
            />

            {/* Tombol tutup */}
            <button
              type="button"
              onClick={handleCloseBanner}
              aria-label="Tutup pesan rahasia"
              className="
                absolute right-4 top-4 z-10
                flex h-8 w-8 items-center justify-center
                rounded-full text-rose-400
                transition hover:bg-rose-100
                hover:text-rose-700
              "
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10">
              {/* Ikon utama */}
              <div
                className="
                  mx-auto mb-5 flex h-20 w-20
                  items-center justify-center
                  rounded-full border border-rose-200
                  bg-white/80 shadow-lg shadow-rose-200/50
                "
              >
                <div className="relative">
                  <Heart
                    className="
                      h-11 w-11 fill-rose-500
                      text-rose-500 animate-pulse
                    "
                  />
                  <Sparkles
                    className="
                      absolute -right-3 -top-3
                      h-5 w-5 fill-amber-300
                      text-amber-400
                    "
                  />
                </div>
              </div>

              {/* Judul */}
              <div className="mb-5 flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />

                <h2
                  id="secret-love-title"
                  className="
                    font-serif text-xl font-bold
                    text-rose-700 sm:text-2xl
                  "
                >
                  {SECRET_MESSAGE.title}
                </h2>

                <Sparkles className="h-4 w-4 text-amber-400" />
              </div>

              {/* Isi surat rahasia */}
              <div
                className="
                  space-y-4 text-left
                  text-sm leading-7 text-stone-700
                  sm:text-[15px]
                "
              >
                {SECRET_MESSAGE.paragraphs.map(
                  (paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ),
                )}
              </div>

              {/* Penutup */}
              <div className="my-6 border-t border-rose-200/80" />

              <p
                className="
                  font-serif text-base font-semibold
                  leading-relaxed text-rose-700
                  sm:text-lg
                "
              >
                {SECRET_MESSAGE.closing}
              </p>

              <div className="mt-5 text-2xl tracking-widest">
                💗 ✨ 💗
              </div>

              <p className="mt-3 text-xs italic text-rose-400">
                A little secret, made with all my love.
              </p>
            </div>
          </article>
        </div>
      )}

      {/* =====================================================
          3. FULL SCREEN FLOATING HEART CELEBRATION
      ====================================================== */}

      {activeBurst.length > 0 && (
        <div
          className="
            pointer-events-none fixed inset-0
            z-[110] overflow-hidden
          "
          aria-hidden="true"
        >
          {activeBurst.map((heart) => (
            <span
              key={heart.id}
              className="
                absolute select-none
                animate-float-burst
                will-change-transform
              "
              style={{
                left: `${heart.left}%`,
                top: `${heart.top}%`,
                fontSize: `${heart.size}px`,
                animationDelay: `${heart.delay}s`,
                '--drift-x': `${heart.driftX}px`,
                '--rotation': `${heart.rotation}deg`,
              } as React.CSSProperties}
            >
              {heart.emoji}
            </span>
          ))}
        </div>
      )}

      {/* =====================================================
          4. ANIMATION STYLES
      ====================================================== */}

      <style>{`
        @keyframes float-burst {
          0% {
            opacity: 0;
            transform:
              translate3d(0, 30px, 0)
              scale(0.3)
              rotate(0deg);
          }

          15% {
            opacity: 1;
            transform:
              translate3d(0, 0, 0)
              scale(1.2)
              rotate(10deg);
          }

          65% {
            opacity: 1;
            transform:
              translate3d(
                var(--drift-x, 0px),
                -120px,
                0
              )
              scale(1)
              rotate(var(--rotation, 30deg));
          }

          100% {
            opacity: 0;
            transform:
              translate3d(
                calc(var(--drift-x, 0px) * 1.5),
                -260px,
                0
              )
              scale(0.65)
              rotate(
                calc(var(--rotation, 30deg) * 1.5)
              );
          }
        }

        .animate-float-burst {
          animation: float-burst 4.2s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float-burst {
            animation: none !important;
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
};
