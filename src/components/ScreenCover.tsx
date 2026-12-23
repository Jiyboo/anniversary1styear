
import React from 'react';
import { Mail, Sparkles, Heart } from 'lucide-react';
import { CardData } from '../types';

interface ScreenCoverProps {
  cardData: CardData;
  onOpen: () => void;
}

export const ScreenCover: React.FC<ScreenCoverProps> = ({
  cardData,
  onOpen,
}) => {
  return (
    <div className="
      relative min-h-[90vh]
      flex flex-col items-center justify-center
      text-center px-4 py-10 sm:py-12
    ">

      {/* Kartu romantis dengan hiasan amplop */}
      <div className="relative z-10 max-w-2xl w-full mx-auto">

        {/* Efek cahaya lembut di belakang kartu */}
        <div className="
          absolute -inset-4
          bg-gradient-to-r
          from-pink-300/40 via-rose-200/40 to-purple-300/40
          rounded-3xl blur-2xl opacity-70
          animate-pulse-glow pointer-events-none
        " />

        {/* Kartu utama */}
        <div className="
          relative card-glass rounded-3xl
          p-5 sm:p-10
          shadow-xl border border-rose-100/80
          box-border overflow-hidden
        ">

          {/* Ilustrasi amplop romantis */}
          <div className="
            mx-auto w-20 h-20 sm:w-24 sm:h-24
            mb-6 rounded-full
            bg-gradient-to-br from-rose-400 to-pink-500
            flex items-center justify-center
            shadow-lg shadow-rose-300/50
            border-4 border-white
            animate-float-slow
          ">
            <div className="relative flex items-center justify-center">
              <Mail className="w-9 h-9 sm:w-11 sm:h-11 text-white" />

              <Heart className="
                w-5 h-5 text-rose-200
                fill-rose-100 absolute
                -top-1 -right-2 animate-pulse
              " />
            </div>
          </div>

          {/* Judul utama - Responsif dan tidak terpotong */}
          <h1 className="
            w-full max-w-xl mx-auto
            font-serif-display
            text-2xl sm:text-3xl md:text-4xl
            lg:text-[2.75rem]
            font-bold tracking-tight
            text-gradient-rose
            mb-4
            leading-tight
            text-center
            whitespace-normal
            break-words
            [overflow-wrap:anywhere]
          ">
            {cardData.coverTitle}
          </h1>

          {/* Deskripsi pembuka */}
          <p className="
            w-full max-w-lg mx-auto
            text-sm sm:text-base md:text-lg
            text-stone-600 font-medium
            mb-6 leading-relaxed
            text-center break-words
          ">
            {cardData.coverSubtitle}
          </p>

          {/* Label anniversary */}
          <div className="
            inline-flex items-center justify-center
            flex-wrap gap-1.5
            px-4 py-2
            rounded-full
            bg-rose-50
            border border-rose-200/70
            text-rose-700 text-xs sm:text-sm
            font-semibold mb-8
            shadow-sm
            max-w-full
          ">
            <Sparkles className="
              w-3.5 h-3.5
              text-amber-500 fill-amber-400
              shrink-0
            " />

            <span className="text-center break-words">
              Merayakan 1 Tahun Bersama {cardData.recipientName}
            </span>
          </div>

          {/* Tombol untuk membuka perjalanan kenangan */}
          <div>
            <button
              id="cover-open-button"
              onClick={onOpen}
              className="
                group relative
                inline-flex items-center justify-center
                gap-2 sm:gap-3
                px-6 py-3.5
                sm:px-10 sm:py-4
                rounded-full
                text-sm sm:text-lg
                font-semibold text-white
                bg-gradient-to-r
                from-rose-500 via-pink-500 to-rose-600
                shadow-lg shadow-rose-400/40
                hover:shadow-rose-500/60
                hover:scale-105
                active:scale-95
                transition-all duration-300
                cursor-pointer overflow-hidden
                max-w-full
              "
            >

              {/* Efek kilauan saat kursor diarahkan */}
              <div className="
                absolute inset-0
                -translate-x-full
                group-hover:translate-x-full
                transition-transform duration-1000
                bg-gradient-to-r
                from-transparent via-white/30 to-transparent
                pointer-events-none
              " />

              <span className="tracking-wide">
                Kenang Kembali Setahun Perjalanan Kita
              </span>

              <Heart className="
                w-5 h-5 shrink-0
                text-rose-100 fill-white
                group-hover:scale-125
                transition-transform
              " />
            </button>
          </div>

          {/* Pesan kecil di bagian bawah */}
          <p className="
            mt-6 text-xs sm:text-sm
            text-rose-400 font-medium
          ">
            Nyalakan suara untuk pengalaman yang lebih berkesan 🎶
          </p>

        </div>
      </div>
    </div>
  );
};
