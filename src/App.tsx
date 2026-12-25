
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  Sparkles,
  Lock,
  Clock,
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

// IMPORT ANNIVERSARY COUNTER
import { AnniversaryCounter } from './components/AnniversaryCounter';

import { romanticAudio } from './utils/audio';

// ==========================================
// TARGET DATE: 31 DECEMBER 2026, 00:00 WIB
// ==========================================

const TARGET_DATE = new Date(
  '2026-12-31T00:00:00+07:00'
).getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const difference = Math.max(0, TARGET_DATE - Date.now());

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

// ==========================================
// COUNTDOWN LOCK SCREEN
// ==========================================

function CountdownScreen() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const countdownItems = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#fff0f3] via-[#fffafa] to-[#fce7f3] flex items-center justify-center px-4 py-10">

      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-100px] left-[-80px] w-72 h-72 bg-pink-200/40 rounded-full blur-3xl" />

        <div className="absolute bottom-[-100px] right-[-80px] w-80 h-80 bg-rose-200/40 rounded-full blur-3xl" />

        <div className="absolute top-1/4 right-10 w-40 h-40 bg-purple-200/30 rounded-full blur-3xl" />
      </div>

      {/* Floating Hearts */}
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

      {/* Main Countdown Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-xl"
      >
        <div className="relative bg-white/80 backdrop-blur-xl border border-rose-200/80 rounded-[2rem] shadow-[0_20px_80px_rgba(244,63,94,0.12)] px-5 py-9 sm:px-10 sm:py-12 text-center">

          {/* Decorative Corners */}
          <div className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-rose-300/60 rounded-tl-xl" />

          <div className="absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 border-rose-300/60 rounded-tr-xl" />

          <div className="absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 border-rose-300/60 rounded-bl-xl" />

          <div className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-rose-300/60 rounded-br-xl" />

          {/* Lock Icon */}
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
            <Heart className="w-10 h-10 text-white fill-white" />
          </motion.div>

          {/* Heading */}
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] font-bold text-rose-400 mb-3">
            Something Special Is Coming
          </p>

          <h1 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-rose-900 leading-tight mb-4">
            Sabar yaaa,
            <br />
            dikit lagi kok!
          </h1>

          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="flex justify-center mb-5"
          >
            <span className="text-3xl">💕</span>
          </motion.div>

          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-3">
            Ada sesuatu yang spesial sedang aku persiapkan
            untuk kamu. Sedikit kesabaran lagi ya, sayang.
          </p>

          <p className="text-rose-500 font-semibold text-sm sm:text-base mb-8">
            Janji, penantiannya akan sepadan dengan senyummu. ❤️
          </p>

          {/* Countdown Label */}
          <div className="flex items-center justify-center gap-2 mb-4 text-rose-700">
            <Clock className="w-4 h-4" />

            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest">
              The Surprise Begins In
            </span>

            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          {/* Countdown Timer */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-8">
            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="bg-gradient-to-b from-rose-50 to-pink-100/80 border border-rose-200 rounded-2xl py-4 px-1 shadow-sm"
              >
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0.5, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif-display text-3xl sm:text-4xl font-bold text-rose-600 tabular-nums"
                >
                  {String(item.value).padStart(2, '0')}
                </motion.div>

                <p className="text-[9px] sm:text-xs uppercase tracking-wider font-bold text-stone-500 mt-2">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Target Date */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-rose-50 border border-rose-200 rounded-full text-rose-700 text-xs sm:text-sm font-bold">
            <Lock className="w-4 h-4" />
            <span>December 31, 2026 • 00:00 WIB</span>
          </div>

          {/* Bottom Message */}
          <div className="mt-8 pt-6 border-t border-rose-100">
            <p className="font-serif-display italic text-lg sm:text-xl text-rose-800">
              "Good things are worth waiting for."
            </p>

            <p className="text-[10px] text-stone-400 uppercase tracking-widest mt-3">
              Made with love, just for you
            </p>
          </div>
        </div>

        {/* Branding */}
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
  const [currentStep, setCurrentStep] = useState<ScreenStep>('cover');

  const [cardData, setCardData] = useState<CardData>(INITIAL_CARD_DATA);

  // Countdown unlock state
  const [isUnlocked, setIsUnlocked] = useState(
    () => Date.now() >= TARGET_DATE
  );

  // Automatically unlock website at target time
  useEffect(() => {
    if (isUnlocked) return;

    const checkUnlock = () => {
      if (Date.now() >= TARGET_DATE) {
        setIsUnlocked(true);
      }
    };

    const timer = window.setInterval(checkUnlock, 1000);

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

  // Lock entire website before anniversary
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

      {/* Background */}
      <BackgroundParticles />
      <CursorSparkles />

      {/* Easter Egg */}
      <EasterEggHearts />

      {/* Music */}
      <AudioToggle />

      {/* Progress Bar */}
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

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto">

        <AnimatePresence mode="wait">

          {/* ==================================
              COVER + ANNIVERSARY COUNTER
          ================================== */}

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

              {/* ANNIVERSARY COUNTER APPEARS HERE */}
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

      {/* Footer */}
      <footer className="relative z-20 py-4 text-center text-xs text-stone-400 font-medium select-none">
        <p>
          JIAF &bull; Made with all the love in the universe &bull; Forever &amp; Always
        </p>
      </footer>
    </div>
  );
}
