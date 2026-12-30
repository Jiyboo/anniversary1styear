
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  Sparkles,
  Lock,
  Clock,
  Gift,
} from 'lucide-react';

import { ScreenStep, CardData, PhotoItem } from './types';
import { INITIAL_CARD_DATA } from './data/cardData';

import { BackgroundParticles } from './components/BackgroundParticles';
import { CursorSparkles } from './components/CursorSparkles';
import { AudioToggle } from './components/AudioToggle';
import { EasterEggHearts } from './components/EasterEggHearts';

import { ScreenCover } from './components/ScreenCover';
import { ScreenQuestion } from './components/ScreenQuestion';
import { ScreenGallery } from './components/ScreenGallery';
import { ScreenQuiz } from './components/ScreenQuiz';
import { ScreenLetter } from './components/ScreenLetter';

import { AnniversaryCounter } from './components/AnniversaryCounter';
import { romanticAudio } from './utils/audio';

// ==========================================
// TARGET DATE: 31 DECEMBER 2026, 00:00 WIB
// ==========================================

const TARGET_DATE = new Date(
<<<<<<< HEAD
  '2026-12-26T00:45:00+07:00'
=======
  '2026-12-26T00:41:00+07:00'
>>>>>>> origin/dev
).getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(now: number): TimeLeft {
  const difference = Math.max(0, TARGET_DATE - now);

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

// ==========================================
// DYNAMIC ROMANTIC MESSAGES
// ==========================================

function getCountdownMessage(
  difference: number,
  days: number
) {
  // FINAL 5 SECONDS
  if (difference <= 5000 && difference > 0) {
    return {
      eyebrow: 'THE MOMENT IS ALMOST HERE',
      title: 'Ayo Sayang!',
      description: 'Kita hitung bersama ya...',
      footer: '5 detik menuju hari spesial kita! ❤️',
      icon: 'final',
    };
  }

  // LAST MINUTE
  if (difference <= 60000) {
    return {
      eyebrow: 'ONE LAST MINUTE',
      title: 'Sebentar lagi, Sayang...',
      description:
        'Ini menit terakhir kita menunggu. Tarik napas dulu ya, karena sebentar lagi kejutan spesial kita dimulai.',
      footer: 'Aku sudah tidak sabar! ❤️',
      icon: 'heart',
    };
  }

  // LAST 10 MINUTES
  if (difference <= 600000) {
    return {
      eyebrow: 'ALMOST THERE',
      title: 'Tinggal beberapa menit!',
      description:
        'Sayang, sebentar lagi kita sampai di hari yang sudah ditunggu-tunggu. Jangan ke mana-mana ya!',
      footer: 'Our special moment is coming! 💕',
      icon: 'gift',
    };
  }

  // LESS THAN 24 HOURS
  if (difference < 86400000) {
    return {
      eyebrow: 'LESS THAN ONE DAY',
      title: 'Dikit lagi ya, Sayang!',
      description:
        'Tinggal menghitung jam. Aku sudah menyiapkan sesuatu yang spesial untuk kita.',
      footer: 'Besok akan menjadi hari yang indah! ❤️',
      icon: 'heart',
    };
  }

  // EXACTLY 1 DAY REMAINING
  if (days === 1) {
    return {
      eyebrow: 'TOMORROW IS OUR DAY',
      title: 'Besok, Sayang!',
      description:
        'Tidak terasa perjalanan kita sudah sejauh ini. Besok kita akan merayakan hari spesial bersama.',
      footer: 'Satu hari lagi menuju cerita baru kita! 💗',
      icon: 'gift',
    };
  }

  // EXACTLY 2 DAYS REMAINING
  if (days === 2) {
    return {
      eyebrow: 'ONLY TWO DAYS LEFT',
      title: 'Dua hari lagi!',
      description:
        'Sedikit lagi ya, sayang. Terima kasih sudah menemani perjalanan ini sampai sejauh ini.',
      footer: 'Aku tidak sabar merayakannya bersamamu! ❤️',
      icon: 'heart',
    };
  }

  // EXACTLY 3 DAYS REMAINING
  if (days === 3) {
    return {
      eyebrow: 'THREE DAYS TO GO',
      title: 'Tinggal 3 hari lagi!',
      description:
        'Wah, sudah semakin dekat! Siapkan senyum termanismu ya, karena ada sesuatu yang spesial menantimu.',
      footer: 'Our special day is getting closer! 💕',
      icon: 'gift',
    };
  }

  // NORMAL COUNTDOWN
  return {
    eyebrow: 'SOMETHING SPECIAL IS COMING',
    title: 'Sabar yaaa,',
    description:
      'Dikit lagi kok, sayang! Ada sesuatu yang spesial sedang aku persiapkan untuk kamu. Terima kasih sudah mau menunggu.',
    footer: 'Janji, penantiannya akan sepadan dengan senyummu. ❤️',
    icon: 'heart',
  };
}

// ==========================================
// COUNTDOWN LOCK SCREEN
// ==========================================

function CountdownScreen() {
  const [now, setNow] = useState(() => Date.now());

  // Update countdown continuously
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 200);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        setNow(Date.now());
      }
    };

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange
    );

    return () => {
      window.clearInterval(timer);
      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      );
    };
  }, []);

  const difference = Math.max(0, TARGET_DATE - now);
  const timeLeft = getTimeLeft(now);

  const message = getCountdownMessage(
    difference,
    timeLeft.days
  );

  const isFinalCountdown =
    difference <= 5000 && difference > 0;

  const finalNumber = Math.min(
    5,
    Math.ceil(difference / 1000)
  );

  const countdownItems = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  const renderIcon = () => {
    if (message.icon === 'final') {
      return <Sparkles className="w-10 h-10 text-white" />;
    }

    if (message.icon === 'gift') {
      return <Gift className="w-10 h-10 text-white" />;
    }

    return <Heart className="w-10 h-10 text-white fill-white" />;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#fff0f3] via-[#fffafa] to-[#fce7f3] flex items-center justify-center px-4 py-10">

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-100px] left-[-80px] w-72 h-72 bg-pink-200/40 rounded-full blur-3xl" />

        <div className="absolute bottom-[-100px] right-[-80px] w-80 h-80 bg-rose-200/40 rounded-full blur-3xl" />

        <div className="absolute top-1/4 right-10 w-40 h-40 bg-purple-200/30 rounded-full blur-3xl" />
      </div>

      {/* FLOATING HEARTS */}
      {[...Array(12)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute pointer-events-none text-rose-300/60"
          initial={{
            y: '110vh',
            x: `${(index * 17 + 5) % 100}vw`,
            opacity: 0,
          }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.7, 0.7, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: 9 + (index % 5) * 2,
            repeat: Infinity,
            delay: index * 0.8,
            ease: 'linear',
          }}
        >
          <Heart
            size={18 + (index % 3) * 10}
            fill="currentColor"
          />
        </motion.div>
      ))}

      {/* MAIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-xl"
      >
        <div className="relative bg-white/85 backdrop-blur-xl border border-rose-200/80 rounded-[2rem] shadow-[0_20px_80px_rgba(244,63,94,0.12)] px-5 py-9 sm:px-10 sm:py-12 text-center">

          {/* DECORATIVE CORNERS */}
          <div className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-rose-300/60 rounded-tl-xl" />

          <div className="absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 border-rose-300/60 rounded-tr-xl" />

          <div className="absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 border-rose-300/60 rounded-bl-xl" />

          <div className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-rose-300/60 rounded-br-xl" />

          {/* ANIMATED ICON */}
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              rotate: [0, -5, 5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center shadow-lg shadow-rose-200"
          >
            {renderIcon()}
          </motion.div>

          {/* DYNAMIC HEADING */}
          <AnimatePresence mode="wait">
            <motion.div
              key={message.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.25em] font-bold text-rose-400 mb-3">
                {message.eyebrow}
              </p>

              <h1 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-rose-900 leading-tight mb-5">
                {message.title}
              </h1>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-4 min-h-[72px] flex items-center justify-center">
                {message.description}
              </p>

              <p className="text-rose-500 font-semibold text-sm sm:text-base mb-8">
                {message.footer}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* FINAL 5 SECOND COUNTDOWN */}
          <AnimatePresence mode="wait">
            {isFinalCountdown && (
              <motion.div
                key="final-countdown"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                className="mb-8"
              >
                <motion.div
                  key={finalNumber}
                  initial={{ scale: 1.6, opacity: 0 }}
                  animate={{
                    scale: [1.3, 1],
                    opacity: 1,
                  }}
                  transition={{ duration: 0.45 }}
                  className="font-serif-display text-8xl sm:text-9xl font-bold text-rose-600 drop-shadow-sm"
                >
                  {finalNumber}
                </motion.div>

                <p className="text-rose-500 font-bold text-sm tracking-[0.2em] uppercase mt-2">
                  {finalNumber === 1 ? 'ONE!' : 'COUNTDOWN'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NORMAL COUNTDOWN */}
          {!isFinalCountdown && (
            <>
              <div className="flex items-center justify-center gap-2 mb-4 text-rose-700">
                <Clock className="w-4 h-4" />

                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest">
                  The Surprise Begins In
                </span>

                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-8">
                {countdownItems.map((item) => (
                  <div
                    key={item.label}
                    className="bg-gradient-to-b from-rose-50 to-pink-100/80 border border-rose-200 rounded-2xl py-4 px-1 shadow-sm"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={item.value}
                        initial={{ opacity: 0.4, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="font-serif-display text-2xl sm:text-4xl font-bold text-rose-600 tabular-nums"
                      >
                        {String(item.value).padStart(2, '0')}
                      </motion.div>
                    </AnimatePresence>

                    <p className="text-[9px] sm:text-xs uppercase tracking-wider font-bold text-stone-500 mt-2">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* TARGET DATE */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-rose-50 border border-rose-200 rounded-full text-rose-700 text-xs sm:text-sm font-bold">
            <Lock className="w-4 h-4" />
            <span>December 31, 2026 • 01:00 WIB</span>
          </div>

          {/* BOTTOM MESSAGE */}
          <div className="mt-8 pt-6 border-t border-rose-100">
            <p className="font-serif-display italic text-lg sm:text-xl text-rose-800">
              "Good things are worth waiting for."
            </p>

            <p className="text-[10px] text-stone-400 uppercase tracking-widest mt-3">
              Made with love, just for you
            </p>
          </div>
        </div>

        {/* BRANDING */}
        <p className="text-center text-xs text-rose-400/80 font-medium mt-6 tracking-wider">
          JIAF • Forever & Always ❤️
        </p>
      </motion.div>
    </div>
  );
}

// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  const [currentStep, setCurrentStep] =
    useState<ScreenStep>('cover');

  const [cardData, setCardData] =
    useState<CardData>(INITIAL_CARD_DATA);

  // COUNTDOWN UNLOCK STATE
  const [isUnlocked, setIsUnlocked] = useState(
    () => Date.now() >= TARGET_DATE
  );

  // AUTOMATIC UNLOCK AT TARGET DATE
  useEffect(() => {
    if (isUnlocked) return;

    const checkUnlock = () => {
      if (Date.now() >= TARGET_DATE) {
        setIsUnlocked(true);
      }
    };

    const timer = window.setInterval(checkUnlock, 200);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkUnlock();
      }
    };

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange
    );

    return () => {
      window.clearInterval(timer);

      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      );
    };
  }, [isUnlocked]);

  // LOCK ENTIRE WEBSITE
  if (!isUnlocked) {
    return <CountdownScreen />;
  }

  // ==========================================
  // ORIGINAL WEBSITE
  // ==========================================

  const stepsList: { key: ScreenStep; label: string }[] = [
    { key: 'cover', label: 'Cover' },
    { key: 'question', label: 'Question' },
    { key: 'gallery', label: 'Moments' },
    { key: 'quiz', label: 'Love Quiz' },
    { key: 'letter', label: 'The Letter' },
  ];

  const currentStepIndex = stepsList.findIndex(
    (s) => s.key === currentStep
  );

  const handleOpenCover = () => {
    romanticAudio.playButtonClick();
    romanticAudio.startMusic();
    romanticAudio.playTransitionWhoosh();

    setCurrentStep('question');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleAnswerYes = () => {
    romanticAudio.playYesCelebration();
    romanticAudio.playTransitionWhoosh();

    setCurrentStep('gallery');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleContinueToQuiz = () => {
    romanticAudio.playButtonClick();
    romanticAudio.playTransitionWhoosh();

    setCurrentStep('quiz');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleAddPhoto = (newPhoto: PhotoItem) => {
    setCardData((prev) => ({
      ...prev,
      photos: [...prev.photos, newPhoto],
    }));
  };

  const handleUpdateCaption = (
    photoId: number,
    newCaption: string
  ) => {
    setCardData((prev) => ({
      ...prev,
      photos: prev.photos.map((photo) =>
        photo.id === photoId
          ? { ...photo, caption: newCaption }
          : photo
      ),
    }));
  };

  const handleFinishQuiz = () => {
    romanticAudio.playButtonClick();
    romanticAudio.playTransitionWhoosh();

    setCurrentStep('letter');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleReplay = () => {
    romanticAudio.playButtonClick();
    romanticAudio.playTransitionWhoosh();

    setCurrentStep('cover');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen bg-[#fffafa] selection:bg-rose-200 selection:text-rose-900 overflow-x-hidden flex flex-col justify-between">

      {/* BACKGROUND */}
      <BackgroundParticles />
      <CursorSparkles />

      {/* EASTER EGG */}
      <EasterEggHearts />

      {/* MUSIC */}
      <AudioToggle />

      {/* PROGRESS BAR */}
      <header className="relative z-30 pt-4 pb-2 px-4 flex justify-center items-center">
        <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-rose-100 shadow-xs">
          {stepsList.map((step, idx) => {
            const isPassed = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div
                key={step.key}
                className="flex items-center gap-2"
              >
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-6 bg-rose-500 shadow-xs'
                      : isPassed
                      ? 'bg-rose-300'
                      : 'bg-stone-200'
                  }`}
                  title={step.label}
                />
              </div>
            );
          })}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto">

        <AnimatePresence mode="wait">

          {/* COVER + ANNIVERSARY COUNTER */}
          {currentStep === 'cover' && (
            <motion.div
              key="cover"
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{
                duration: 0.5,
                ease: 'easeInOut',
              }}
              className="w-full"
            >
              <ScreenCover
                cardData={cardData}
                onOpen={handleOpenCover}
              />

              <div className="relative z-20 w-full px-4 pb-8">
                <AnniversaryCounter
                  recipientName={cardData.recipientName}
                  daysTogether={cardData.daysTogether}
                  variant="cover"
                />
              </div>
            </motion.div>
          )}

          {/* QUESTION */}
          {currentStep === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{
                duration: 0.45,
                ease: 'easeInOut',
              }}
            >
              <ScreenQuestion
                recipientName={cardData.recipientName}
                questionTitle={cardData.questionTitle}
                questionSubtitleInitial={cardData.questionSubtitleInitial}
                questionSubtitleDodge={cardData.questionSubtitleDodge}
                questionYesText={cardData.questionYesText}
                questionNoTexts={cardData.questionNoTexts}
                onAnswerYes={handleAnswerYes}
              />
            </motion.div>
          )}

          {/* GALLERY */}
          {currentStep === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.5,
                ease: 'easeInOut',
              }}
            >
              <ScreenGallery
                galleryTitle={cardData.galleryTitle}
                gallerySubtitle={cardData.gallerySubtitle}
                galleryContinueButtonText={cardData.galleryContinueButtonText}
                daysTogether={cardData.daysTogether}
                photos={cardData.photos}
                milestones={cardData.milestones}
                onContinue={handleContinueToQuiz}
                onAddPhoto={handleAddPhoto}
                onUpdateCaption={handleUpdateCaption}
              />
            </motion.div>
          )}

          {/* QUIZ */}
          {currentStep === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{
                duration: 0.45,
                ease: 'easeInOut',
              }}
            >
              <ScreenQuiz
                quizTitle={cardData.quizTitle}
                questions={cardData.quizQuestions}
                recipientName={cardData.recipientName}
                quizResultTitle={cardData.quizResultTitle}
                quizResultDescription={cardData.quizResultDescription}
                quizResultVerdict={cardData.quizResultVerdict}
                quizContinueButtonText={cardData.quizContinueButtonText}
                onFinishQuiz={handleFinishQuiz}
              />
            </motion.div>
          )}

          {/* LETTER */}
          {currentStep === 'letter' && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.6,
                ease: 'easeInOut',
              }}
            >
              <ScreenLetter
                recipientName={cardData.recipientName}
                senderSignature={cardData.senderSignature}
                letterTitle={cardData.letterTitle}
                letterGreeting={cardData.letterGreeting}
                paragraphs={cardData.letterParagraphs}
                letterAnniversaryBlessingTitle={cardData.letterAnniversaryBlessingTitle}
                letterAnniversaryBlessingSubtitle={cardData.letterAnniversaryBlessingSubtitle}
                letterSignOffLabel={cardData.letterSignOffLabel}
                onReplay={handleReplay}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

{/* FOOTER */}
<footer className="relative z-0 py-4 text-center text-xs text-stone-400 font-medium select-none">
  <p>
    JIAF &bull; Made with all the love in the universe &bull; Forever &amp; Always ❤️
  </p>
</footer>
    </div>
  );
}
