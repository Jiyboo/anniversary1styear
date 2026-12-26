
// ============================================================
// ROMANTIC FANTASY AUDIO ENGINE
// Soft Felt Piano + Acoustic Guitar + Cinematic Strings
// Dreamy Ambient + Music Box + Emotional Sound Effects
// Web Audio API | No external audio files required
// ============================================================

class RomanticAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private masterReverb: ConvolverNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  private isMuted = true;
  private isPlaying = false;
  private timerId: number | null = null;
  private currentStep = 0;

  // ==========================================================
  // MUSIC CONFIGURATION
  // ==========================================================

  private readonly BPM = 68;
  private readonly STEP_DURATION = (60 / this.BPM / 2) * 1000;

  private readonly MASTER_VOLUME = 0.24;

  // Romantic cinematic chord progression
  // Cmaj9 - Am7 - Fmaj7 - Gsus4
  // Cmaj7 - Em7 - Fmaj9 - G6
  private chordProgression = [
    [130.81, 164.81, 196.00, 246.94, 293.66, 329.63],
    [110.00, 130.81, 164.81, 196.00, 261.63, 329.63],
    [87.31, 130.81, 174.61, 220.00, 261.63, 329.63],
    [98.00, 146.83, 196.00, 220.00, 293.66, 392.00],

    [130.81, 164.81, 196.00, 261.63, 329.63, 392.00],
    [82.41, 123.47, 164.81, 196.00, 246.94, 329.63],
    [87.31, 130.81, 174.61, 220.00, 261.63, 349.23],
    [98.00, 146.83, 196.00, 220.00, 293.66, 392.00],
  ];

  // Emotional melodic arrangement
  // null represents a musical rest
  private melody: (number | null)[] = [
    392.00, null, 440.00, 493.88,
    523.25, null, 587.33, 523.25,
    493.88, null, 440.00, 392.00,
    440.00, 523.25, null, 587.33,

    659.25, null, 587.33, 523.25,
    493.88, null, 440.00, 493.88,
    523.25, null, 587.33, 659.25,
    587.33, 523.25, 493.88, null,

    440.00, null, 493.88, 523.25,
    587.33, null, 659.25, 587.33,
    523.25, null, 493.88, 440.00,
    392.00, null, 440.00, 523.25,

    587.33, null, 659.25, 783.99,
    659.25, null, 587.33, 523.25,
    493.88, null, 523.25, 587.33,
    523.25, 493.88, 440.00, 392.00,
  ];

  private pianoPattern = [
    0, 2, 3, 4, 5, 3, 2, 4,
  ];

  private guitarPattern = [
    0, 3, 4, 2, 5, 3, 4, 2,
  ];

  // ==========================================================
  // AUDIO INITIALIZATION
  // ==========================================================

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as any).webkitAudioContext;

      if (!AudioCtx) {
        throw new Error("Web Audio API is not supported.");
      }

      this.ctx = new AudioCtx();

      const ctx = this.ctx;

      this.masterGain = ctx.createGain();
      this.masterReverb = ctx.createConvolver();
      this.dryGain = ctx.createGain();
      this.wetGain = ctx.createGain();

      this.compressor = ctx.createDynamicsCompressor();

      // Master volume
      this.masterGain.gain.value = this.isMuted
        ? 0
        : this.MASTER_VOLUME;

      // Dry / wet balance
      this.dryGain.gain.value = 0.78;
      this.wetGain.gain.value = 0.22;

      // Cinematic reverb
      this.masterReverb.buffer = this.createImpulseResponse(
        ctx,
        4.5,
        2.8
      );

      // Gentle audio compression
      this.compressor.threshold.value = -22;
      this.compressor.knee.value = 24;
      this.compressor.ratio.value = 3;
      this.compressor.attack.value = 0.015;
      this.compressor.release.value = 0.35;

      // Audio routing
      this.masterGain.connect(this.dryGain);
      this.dryGain.connect(this.compressor);

      this.masterGain.connect(this.masterReverb);
      this.masterReverb.connect(this.wetGain);
      this.wetGain.connect(this.compressor);

      this.compressor.connect(ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  // ==========================================================
  // NATURAL REVERB GENERATOR
  // ==========================================================

  private createImpulseResponse(
    ctx: AudioContext,
    duration = 4.5,
    decay = 2.8
  ): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);

    const impulse = ctx.createBuffer(
      2,
      length,
      sampleRate
    );

    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);

      for (let i = 0; i < length; i++) {
        const progress = i / length;

        const envelope = Math.pow(
          1 - progress,
          decay
        );

        data[i] =
          (Math.random() * 2 - 1) *
          envelope *
          0.35;
      }
    }

    return impulse;
  }

  // ==========================================================
  // AUDIO CONTROL
  // ==========================================================

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;

    const ctx = this.getContext();

    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(
        ctx.currentTime
      );

      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : this.MASTER_VOLUME,
        ctx.currentTime,
        0.5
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

    try {
      this.getContext();
      this.scheduleNextArpeggio();
    } catch (error) {
      this.isPlaying = false;
      console.warn("Audio initialization failed:", error);
    }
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

    osc1.type = "triangle";
    osc2.type = "sine";

    osc1.frequency.value = freq;
    osc2.frequency.value = freq;

    osc1.detune.value = -2;
    osc2.detune.value = 2;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, startTime);

    filter.frequency.exponentialRampToValueAtTime(
      650,
      startTime + duration
    );

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, velocity * 0.16),
      startTime + 0.035
    );

    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0001, velocity * 0.045),
      startTime + 0.4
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

    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  // ==========================================================
  // INSTRUMENT 2: ACOUSTIC GUITAR
  // ==========================================================

  private playGuitar(
    freq: number,
    startTime: number,
    velocity = 0.3
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "triangle";
    osc2.type = "sine";
    osc3.type = "sine";

    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 2;
    osc3.frequency.value = freq * 3;

    osc1.detune.value = -1.5;
    osc2.detune.value = 1;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3400, startTime);

    filter.frequency.exponentialRampToValueAtTime(
      1100,
      startTime + 1.6
    );

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.linearRampToValueAtTime(
      velocity * 0.11,
      startTime + 0.012
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + 1.7
    );

    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);

    osc1.stop(startTime + 1.75);
    osc2.stop(startTime + 1.75);
    osc3.stop(startTime + 1.75);
  }

  // ==========================================================
  // INSTRUMENT 3: CINEMATIC STRINGS
  // ==========================================================

  private playStrings(
    frequencies: number[],
    startTime: number,
    duration = 4
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    frequencies.forEach((freq, index) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();

      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = "triangle";
      osc2.type = "sine";

      osc1.frequency.value = freq;
      osc2.frequency.value = freq * 1.002;

      filter.type = "lowpass";
      filter.frequency.value = 850;
      filter.Q.value = 0.5;

      const volume = index === 0 ? 0.022 : 0.016;

      gain.gain.setValueAtTime(0.0001, startTime);

      gain.gain.linearRampToValueAtTime(
        volume,
        startTime + 1.4
      );

      gain.gain.setValueAtTime(
        volume,
        startTime + duration - 0.7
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

      osc1.stop(startTime + duration + 0.05);
      osc2.stop(startTime + duration + 0.05);
    });
  }

  // ==========================================================
  // INSTRUMENT 4: DREAMY AMBIENT PAD
  // ==========================================================

  private playAmbientPad(
    frequencies: number[],
    startTime: number,
    duration = 5
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();

      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.value = freq / 2;

      lfo.type = "sine";
      lfo.frequency.value = 0.12 + index * 0.025;

      lfoGain.gain.value = 2.5;

      lfo.connect(lfoGain);
      lfoGain.connect(osc.detune);

      filter.type = "lowpass";
      filter.frequency.value = 600;

      gain.gain.setValueAtTime(0.0001, startTime);

      gain.gain.linearRampToValueAtTime(
        0.012,
        startTime + 2
      );

      gain.gain.setValueAtTime(
        0.012,
        startTime + duration - 1
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        startTime + duration
      );

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      lfo.start(startTime);

      osc.stop(startTime + duration + 0.05);
      lfo.stop(startTime + duration + 0.05);
    });
  }

  // ==========================================================
  // INSTRUMENT 5: DELICATE MUSIC BOX
  // ==========================================================

  private playBell(
    freq: number,
    startTime: number,
    velocity = 0.12
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sine";
    osc2.type = "sine";

    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 2.01;

    filter.type = "lowpass";
    filter.frequency.value = 5000;

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.linearRampToValueAtTime(
      velocity,
      startTime + 0.015
    );

    gain.gain.exponentialRampToValueAtTime(
      velocity * 0.12,
      startTime + 0.6
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + 3
    );

    osc1.connect(filter);
    osc2.connect(filter);

    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);

    osc1.stop(startTime + 3.1);
    osc2.stop(startTime + 3.1);
  }

  // ==========================================================
  // INSTRUMENT 6: SOFT BASS
  // ==========================================================

  private playBass(
    freq: number,
    startTime: number,
    velocity = 0.2
  ): void {
    if (!this.ctx || !this.masterGain) return;

    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.value = freq / 2;

    filter.type = "lowpass";
    filter.frequency.value = 180;

    gain.gain.setValueAtTime(0.0001, startTime);

    gain.gain.linearRampToValueAtTime(
      velocity * 0.16,
      startTime + 0.08
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + 2.5
    );

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + 2.6);
  }

  // ==========================================================
  // MAIN ROMANTIC MUSIC ARRANGEMENT
  // ==========================================================

  private scheduleNextArpeggio = (): void => {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime;

    const chordIndex =
      Math.floor(this.currentStep / 8) %
      this.chordProgression.length;

    const noteIndex = this.currentStep % 8;

    const chord = this.chordProgression[chordIndex];

    // --------------------------------------------------------
    // 1. Felt piano fingerpicking
    // --------------------------------------------------------

    const pianoNote =
      chord[this.pianoPattern[noteIndex]];

    this.playPiano(
      pianoNote,
      now,
      noteIndex === 0 ? 0.72 : 0.42,
      3.5
    );

    // --------------------------------------------------------
    // 2. Gentle acoustic guitar
    // --------------------------------------------------------

    if (noteIndex % 2 === 0) {
      this.playGuitar(
        chord[this.guitarPattern[noteIndex]],
        now + 0.055,
        noteIndex === 0 ? 0.38 : 0.28
      );
    }

    // --------------------------------------------------------
    // 3. Emotional lead melody
    // --------------------------------------------------------

    if (this.currentStep % 2 === 0) {
      const melodyIndex =
        Math.floor(this.currentStep / 2) %
        this.melody.length;

      const melodyNote = this.melody[melodyIndex];

      if (melodyNote !== null) {
        this.playPiano(
          melodyNote,
          now + 0.12,
          0.32,
          3.2
        );
      }
    }

    // --------------------------------------------------------
    // 4. Warm cinematic strings
    // --------------------------------------------------------

    if (noteIndex === 0) {
      this.playStrings(
        [chord[1], chord[3], chord[4]],
        now,
        5
      );

      // Deep and gentle bass
      this.playBass(
        chord[0],
        now,
        0.65
      );

      // Atmospheric background
      this.playAmbientPad(
        [chord[1], chord[3], chord[5]],
        now,
        5.5
      );
    }

    // --------------------------------------------------------
    // 5. Delicate music box accents
    // --------------------------------------------------------

    if (this.currentStep % 16 === 8) {
      this.playBell(
        chord[4] * 2,
        now + 0.18,
        0.075
      );
    }

    if (this.currentStep % 32 === 24) {
      this.playBell(
        chord[5] * 2,
        now + 0.3,
        0.055
      );
    }

    // --------------------------------------------------------
    // 6. Move to next musical step
    // --------------------------------------------------------

    this.currentStep++;

    this.timerId = window.setTimeout(
      this.scheduleNextArpeggio,
      this.STEP_DURATION
    );
  };

  // ==========================================================
  // SHARED SOUND EFFECT ENGINE
  // ==========================================================

  private playSequence(
    frequencies: number[],
    type: OscillatorType = "sine",
    volume = 0.12,
    duration = 1.2,
    spacing = 0.08
  ): void {
    try {
      const ctx = this.getContext();

      if (!this.masterGain) return;

      frequencies.forEach((freq, index) => {
        const start = ctx.currentTime + index * spacing;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);

        gain.gain.linearRampToValueAtTime(
          volume,
          start + 0.035
        );

        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          start + duration
        );

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(start);
        osc.stop(start + duration + 0.05);
      });
    } catch {
      // Audio fallback
    }
  }

  // ==========================================================
  // SOUND EFFECT 1: EASTER EGG CHIME
  // ==========================================================

  public playEasterEggChime(): void {
    this.playSequence(
      [
        523.25,
        659.25,
        783.99,
        1046.5,
        1318.51,
        1567.98,
      ],
      "sine",
      0.10,
      1.5,
      0.12
    );
  }

  // ==========================================================
  // SOUND EFFECT 2: DODGE SQUEAK
  // ==========================================================

  public playDodgeSqueak(): void {
    try {
      const ctx = this.getContext();

      if (!this.masterGain) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const now = ctx.currentTime;

      osc.type = "triangle";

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

      gain.gain.linearRampToValueAtTime(
        0.10,
        now + 0.03
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.22
      );

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // Audio fallback
    }
  }

  // ==========================================================
  // SOUND EFFECT 3: YES CELEBRATION
  // ==========================================================

  public playYesCelebration(): void {
    this.playSequence(
      [
        392,
        523.25,
        659.25,
        783.99,
        1046.5,
        1318.51,
      ],
      "sine",
      0.12,
      1.8,
      0.14
    );
  }

  // ==========================================================
  // SOUND EFFECT 4: QUIZ OPTION
  // ==========================================================

  public playQuizOptionSound(): void {
    this.playSequence(
      [880, 1320],
      "sine",
      0.075,
      0.35,
      0.09
    );
  }

  // ==========================================================
  // SOUND EFFECT 5: QUIZ CORRECT
  // ==========================================================

  public playQuizCorrectSound(): void {
    this.playSequence(
      [
        523.25,
        659.25,
        783.99,
        1046.5,
      ],
      "sine",
      0.12,
      0.8,
      0.12
    );
  }

  // ==========================================================
  // SOUND EFFECT 6: QUIZ WRONG
  // ==========================================================

  public playQuizWrongSound(): void {
    this.playSequence(
      [320, 260, 180],
      "triangle",
      0.09,
      0.35,
      0.12
    );
  }

  // ==========================================================
  // SOUND EFFECT 7: CONFETTI POP
  // ==========================================================

  public playConfettiPop(): void {
    this.playSequence(
      [
        523.25,
        659.25,
        783.99,
        1046.5,
        1318.51,
      ],
      "sine",
      0.10,
      1.3,
      0.09
    );
  }

  // ==========================================================
  // SOUND EFFECT 8: BUTTON CLICK
  // ==========================================================

  public playButtonClick(): void {
    try {
      const ctx = this.getContext();

      if (!this.masterGain) return;

      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";

      osc.frequency.setValueAtTime(540, now);

      osc.frequency.exponentialRampToValueAtTime(
        820,
        now + 0.025
      );

      osc.frequency.exponentialRampToValueAtTime(
        320,
        now + 0.07
      );

      gain.gain.setValueAtTime(0.0001, now);

      gain.gain.linearRampToValueAtTime(
        0.065,
        now + 0.008
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.08
      );

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Audio fallback
    }
  }

  // ==========================================================
  // SOUND EFFECT 9: CINEMATIC TRANSITION WHOOSH
  // ==========================================================

  public playTransitionWhoosh(): void {
    try {
      const ctx = this.getContext();

      if (!this.masterGain) return;

      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";

      osc.frequency.setValueAtTime(260, now);

      osc.frequency.exponentialRampToValueAtTime(
        680,
        now + 0.18
      );

      osc.frequency.exponentialRampToValueAtTime(
        440,
        now + 0.4
      );

      filter.type = "lowpass";

      filter.frequency.setValueAtTime(800, now);

      filter.frequency.exponentialRampToValueAtTime(
        2400,
        now + 0.15
      );

      filter.frequency.exponentialRampToValueAtTime(
        400,
        now + 0.4
      );

      gain.gain.setValueAtTime(0.0001, now);

      gain.gain.linearRampToValueAtTime(
        0.09,
        now + 0.08
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + 0.4
      );

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.42);

      this.playBell(
        1174.66,
        now + 0.08,
        0.055
      );
    } catch {
      // Audio fallback
    }
  }

  // ==========================================================
  // SOUND EFFECT 10: INTENSE CONFETTI RAIN
  // ==========================================================

  public playIntenseConfettiRainSound(): void {
    this.playSequence(
      [
        587.33,
        880,
        1174.66,
        1318.51,
        1760,
        1567.98,
        2093,
        1760,
        1318.51,
      ],
      "sine",
      0.095,
      0.9,
      0.09
    );
  }
}

// ============================================================
// GLOBAL AUDIO INSTANCE
// ============================================================

export const romanticAudio = new RomanticAudioManager();
