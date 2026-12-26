// ============================================================
// ROMANTIC CINEMATIC AUDIO ENGINE
// Soft Piano + Acoustic Guitar + Warm Strings + Ambient
// Web Audio API | No external audio files required
// ============================================================

class RomanticAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted = true;
  private isPlaying = false;
  private timerId: number | null = null;
  private currentStep = 0;

  private readonly BPM = 76;
  private readonly STEP_DURATION = (60 / this.BPM / 2) * 1000;

  // Romantic progression: Cmaj9 - Am7 - Fmaj7 - Gsus4
  private chordProgression = [
    [130.81, 164.81, 196.00, 246.94, 293.66, 329.63],
    [110.00, 130.81, 164.81, 196.00, 261.63, 329.63],
    [87.31, 130.81, 174.61, 220.00, 261.63, 329.63],
    [98.00, 146.83, 196.00, 220.00, 293.66, 392.00],
    [82.41, 123.47, 164.81, 196.00, 246.94, 329.63],
    [87.31, 130.81, 174.61, 196.00, 261.63, 392.00],
  ];

  // Main romantic melody
  private melody = [
    392.00, 440.00, 493.88, 523.25,
    587.33, 523.25, 493.88, 440.00,
    392.00, 440.00, 523.25, 587.33,
    659.25, 587.33, 523.25, 493.88,

    440.00, 493.88, 523.25, 659.25,
    587.33, 523.25, 493.88, 440.00,
    392.00, 440.00, 493.88, 587.33,
    523.25, 493.88, 440.00, 392.00,
  ];

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as any).webkitAudioContext;

      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();

      this.masterGain.gain.value = this.isMuted ? 0 : 0.24;

      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;

    const ctx = this.getContext();

    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.24,
        ctx.currentTime,
        0.3
      );
    }

    if (!this.isMuted && !this.isPlaying) {
      this.startMusic();
    }

    return this.isMuted;
  }

  public unmute(): void {
    if (this.isMuted) {
      this.toggleMute();
    }
  }

  public startMusic(): void {
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.getContext();
    this.scheduleNextArpeggio();
  }

  public stopMusic(): void {
    this.isPlaying = false;

    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  // ==========================================================
  // INSTRUMENT 1: FELT PIANO
  // ==========================================================

  private playPiano(
    freq: number,
    startTime: number,
    velocity = 0.4,
    duration = 3
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 1.002;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      450,
      startTime + duration
    );

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.linearRampToValueAtTime(
      velocity * 0.22,
      startTime + 0.025
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + duration
    );

    osc1.connect(filter);
    osc2.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);

    osc1.stop(startTime + duration);
    osc2.stop(startTime + duration);
  }

  // ==========================================================
  // INSTRUMENT 2: SOFT ACOUSTIC GUITAR
  // ==========================================================

  private playGuitar(
    freq: number,
    startTime: number,
    velocity = 0.3
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    harmonic.type = 'sine';

    osc.frequency.value = freq;
    harmonic.frequency.value = freq * 2;

    filter.type = 'lowpass';
    filter.frequency.value = 3000;

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.linearRampToValueAtTime(
      velocity * 0.13,
      startTime + 0.008
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + 1.8
    );

    osc.connect(filter);
    harmonic.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);

    osc.stop(startTime + 1.85);
    harmonic.stop(startTime + 1.85);
  }

  // ==========================================================
  // INSTRUMENT 3: WARM STRING / AMBIENT PAD
  // ==========================================================

  private playStrings(
    frequencies: number[],
    startTime: number,
    duration = 3.5
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    frequencies.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.value = freq;

      filter.type = 'lowpass';
      filter.frequency.value = 700;

      gain.gain.setValueAtTime(0.0001, startTime);

      gain.gain.linearRampToValueAtTime(
        0.025,
        startTime + 0.8
      );

      gain.gain.setValueAtTime(
        0.025,
        startTime + duration - 0.5
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + duration
      );

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    });
  }

  // ==========================================================
  // INSTRUMENT 4: ROMANTIC BELL
  // ==========================================================

  private playBell(
    freq: number,
    startTime: number,
    velocity = 0.15
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.linearRampToValueAtTime(
      velocity,
      startTime + 0.015
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + 2.5
    );

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + 2.6);
  }

  // ==========================================================
  // MAIN MUSIC ARRANGEMENT
  // ==========================================================

  private scheduleNextArpeggio = (): void => {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime;

    const chordIndex =
      Math.floor(this.currentStep / 8) %
      this.chordProgression.length;

    const noteIndex = this.currentStep % 8;

    const chord = this.chordProgression[chordIndex];

    // Gentle piano fingerpicking
    const pianoPattern = [
      0, 2, 3, 4, 5, 3, 2, 4
    ];

    const guitarPattern = [
      0, 3, 4, 2, 5, 3, 4, 2
    ];

    this.playPiano(
      chord[pianoPattern[noteIndex]],
      now,
      noteIndex === 0 ? 0.7 : 0.4,
      3
    );

    // Acoustic guitar on alternating beats
    if (noteIndex % 2 === 0) {
      this.playGuitar(
        chord[guitarPattern[noteIndex]],
        now + 0.06,
        0.32
      );
    }

    // Soft melodic notes
    if (this.currentStep % 2 === 0) {
      const melodyIndex =
        Math.floor(this.currentStep / 2) %
        this.melody.length;

      this.playPiano(
        this.melody[melodyIndex],
        now + 0.12,
        0.28,
        2.8
      );
    }

    // Warm strings at the beginning of each chord
    if (noteIndex === 0) {
      this.playStrings(
        [chord[1], chord[3], chord[4]],
        now,
        4
      );
    }

    // Delicate bell accents
    if (this.currentStep % 8 === 4) {
      this.playBell(
        chord[4] * 2,
        now + 0.2,
        0.09
      );
    }

    this.currentStep++;

    this.timerId = window.setTimeout(
      this.scheduleNextArpeggio,
      this.STEP_DURATION
    );
  };

  // ==========================================================
  // SHARED SOUND EFFECT HELPER
  // ==========================================================

  private playSequence(
    frequencies: number[],
    type: OscillatorType = 'sine',
    volume = 0.15,
    duration = 1.2,
    spacing = 0.08
  ): void {
    try {
      const ctx = this.getContext();

      frequencies.forEach((freq, index) => {
        const start = ctx.currentTime + index * spacing;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);

        gain.gain.linearRampToValueAtTime(
          volume,
          start + 0.025
        );

        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          start + duration
        );

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.05);
      });
    } catch {
      // Audio fallback
    }
  }

  // ==========================================================
  // SOUND EFFECTS
  // ==========================================================

  public playEasterEggChime(): void {
    this.playSequence(
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98],
      'sine',
      0.12,
      1.2,
      0.09
    );
  }

  public playDodgeSqueak(): void {
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const now = ctx.currentTime;

      osc.type = 'triangle';

      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(
        750,
        now + 0.09
      );

      osc.frequency.exponentialRampToValueAtTime(
        400,
        now + 0.18
      );

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.22
      );

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // Audio fallback
    }
  }

  public playYesCelebration(): void {
    this.playSequence(
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.51],
      'sine',
      0.16,
      1.8,
      0.12
    );
  }

  public playQuizOptionSound(): void {
    this.playSequence(
      [880, 1320],
      'sine',
      0.10,
      0.4,
      0.07
    );
  }

  public playQuizCorrectSound(): void {
    this.playSequence(
      [523.25, 659.25, 783.99, 1046.5],
      'sine',
      0.15,
      0.65,
      0.09
    );
  }

  public playQuizWrongSound(): void {
    this.playSequence(
      [320, 260, 180],
      'triangle',
      0.12,
      0.32,
      0.09
    );
  }

  public playConfettiPop(): void {
    this.playSequence(
      [523.25, 659.25, 783.99, 1046.5, 1318.51],
      'sine',
      0.13,
      1.5,
      0.07
    );
  }

  public playButtonClick(): void {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';

      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(
        820,
        now + 0.025
      );

      osc.frequency.exponentialRampToValueAtTime(
        320,
        now + 0.06
      );

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.10, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.06
      );

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Audio fallback
    }
  }

  public playTransitionWhoosh(): void {
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';

      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(
        680,
        now + 0.18
      );

      osc.frequency.exponentialRampToValueAtTime(
        440,
        now + 0.35
      );

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now);

      filter.frequency.exponentialRampToValueAtTime(
        2400,
        now + 0.15
      );

      filter.frequency.exponentialRampToValueAtTime(
        400,
        now + 0.35
      );

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.08);

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.35
      );

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.36);

      this.playBell(1174.66, now + 0.06, 0.08);
    } catch {
      // Audio fallback
    }
  }

  public playIntenseConfettiRainSound(): void {
    this.playSequence(
      [
        587.33, 880, 1174.66, 1318.51,
        1760, 1567.98, 2093, 1760, 1318.51
      ],
      'sine',
      0.12,
      0.85,
      0.07
    );
  }
}

export const romanticAudio = new RomanticAudioManager();