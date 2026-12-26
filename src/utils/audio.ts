// ============================================================
// ROMANTIC FANTASY AUDIO ENGINE
// Soft Felt Piano + Acoustic Guitar + Cinematic Strings
// Dreamy Ambient + Music Box + Emotional Sound Effects
// Web Audio API | File musik eksternal bersifat opsional
// ============================================================

class RomanticAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private masterReverb: ConvolverNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  private musicElement: HTMLAudioElement | null = null;
  private musicGain: GainNode | null = null;
  private musicFileFailed = false;

  private isMuted = true;
  private isPlaying = false;
  private timerId: number | null = null;
  private currentStep = 0;

  // ==========================================================
  // MUSIC CONFIGURATION
  // ==========================================================

  // File instrumental milikmu, taruh di folder public/audio/
  private readonly MUSIC_FILE_URL = "/audio/sempurna-instrumental.mp3";
  private readonly MUSIC_FILE_VOLUME = 0.6; // 0.0 - 1.0

  private readonly BPM = 72;
  private readonly STEP_DURATION = (60 / this.BPM / 2) * 1000;
  private readonly MASTER_VOLUME = 0.22;

  // Musik cadangan (komposisi orisinal) jika file tidak ada
  private chordProgression = [
    [98.0, 146.83, 196.0, 220.0, 293.66, 392.0], // Gadd9
    [92.5, 146.83, 185.0, 220.0, 293.66, 369.99], // D/F#
    [82.41, 123.47, 164.81, 196.0, 246.94, 329.63], // Em7
    [65.41, 130.81, 164.81, 196.0, 246.94, 293.66], // Cadd9
    [98.0, 146.83, 196.0, 246.94, 293.66, 392.0], // G
    [73.42, 146.83, 185.0, 220.0, 293.66, 369.99], // D
    [65.41, 130.81, 164.81, 196.0, 246.94, 329.63], // Cadd9
    [73.42, 146.83, 196.0, 220.0, 293.66, 369.99], // Dsus4
  ];

  private melody: (number | null)[] = [
    392.0, null, 440.0, 493.88, 587.33, null, 523.25, 493.88,
    440.0, null, 392.0, 440.0, 493.88, null, 587.33, null,
    587.33, null, 659.25, 587.33, 523.25, null, 493.88, 440.0,
    392.0, null, 440.0, 493.88, 587.33, null, 523.25, null,
    493.88, null, 587.33, 659.25, 587.33, null, 523.25, 493.88,
    440.0, null, 493.88, 523.25, 587.33, null, 659.25, null,
    587.33, null, 523.25, 493.88, 440.0, null, 392.0, 440.0,
    493.88, null, 440.0, 392.0, 392.0, null, null, null,
  ];

  private pianoPattern = [0, 2, 3, 4, 5, 3, 2, 4];
  private guitarPattern = [0, 3, 4, 2, 5, 3, 4, 2];

  // ==========================================================
  // AUDIO INITIALIZATION
  // ==========================================================

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) throw new Error("Web Audio API is not supported.");

      const ctx: AudioContext = new AudioCtx();
      this.ctx = ctx;

      this.masterGain = ctx.createGain();
      this.masterReverb = ctx.createConvolver();
      this.dryGain = ctx.createGain();
      this.wetGain = ctx.createGain();
      this.compressor = ctx.createDynamicsCompressor();

      this.masterGain.gain.value = this.isMuted ? 0 : this.MASTER_VOLUME;

      // Dry / wet balance
      this.dryGain.gain.value = 0.82;
      this.wetGain.gain.value = 0.18;

      // Cinematic reverb
      this.masterReverb.buffer = this.createImpulseResponse(ctx, 4.5, 2.8);

      // Gentle compression
      this.compressor.threshold.value = -22;
      this.compressor.knee.value = 24;
      this.compressor.ratio.value = 3;
      this.compressor.attack.value = 0.015;
      this.compressor.release.value = 0.35;

      // Routing
      this.masterGain.connect(this.dryGain);
      this.dryGain.connect(this.compressor);
      this.masterGain.connect(this.masterReverb);
      this.masterReverb.connect(this.wetGain);
      this.wetGain.connect(this.compressor);
      this.compressor.connect(ctx.destination);
    }

    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  private createImpulseResponse(
    ctx: AudioContext,
    duration = 4.5,
    decay = 2.8
  ): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * envelope * 0.35;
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
    const now = this.getContext().currentTime;

    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setTargetAtTime(
      this.isMuted ? 0 : this.MASTER_VOLUME,
      now,
      0.5
    );

    this.musicGain?.gain.cancelScheduledValues(now);
    this.musicGain?.gain.setTargetAtTime(
      this.isMuted ? 0 : this.MUSIC_FILE_VOLUME,
      now,
      0.5
    );

    if (!this.isMuted && !this.isPlaying) this.startMusic();
    return this.isMuted;
  }

  public unmute(): void {
    if (this.isMuted) this.toggleMute();
  }

  public startMusic(): void {
    if (this.isPlaying) return;
    this.isPlaying = true;

    try {
      this.getContext();

      if (this.musicFileFailed) {
        this.scheduleNextArpeggio();
      } else {
        this.playMusicFile();
      }
    } catch (error) {
      this.isPlaying = false;
      console.warn("Audio initialization failed:", error);
    }
  }

  public stopMusic(): void {
    this.isPlaying = false;
    this.musicElement?.pause();

    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  // ==========================================================
  // BACKGROUND MUSIC FILE
  // ==========================================================

  private playMusicFile(): void {
    const ctx = this.getContext();

    if (!this.musicElement) {
      this.musicElement = new Audio(this.MUSIC_FILE_URL);
      this.musicElement.loop = true;

      // Jalur terpisah tanpa reverb agar suara file tetap jernih
      this.musicGain = ctx.createGain();
      this.musicGain.gain.value = 0;
      this.musicGain.connect(ctx.destination);
      ctx.createMediaElementSource(this.musicElement).connect(this.musicGain);
    }

    // Fade in lembut
    this.musicGain?.gain.setTargetAtTime(
      this.isMuted ? 0 : this.MUSIC_FILE_VOLUME,
      ctx.currentTime,
      0.5
    );

    this.musicElement.play().catch((error: DOMException) => {
      if (!this.isPlaying || error.name === "AbortError") return;

      // Browser menunggu klik pengguna: bisa dicoba lagi nanti
      if (error.name === "NotAllowedError") {
        this.isPlaying = false;
        return;
      }

      // File tidak ada / rusak: pakai musik cadangan
      console.warn("File musik gagal diputar:", error);
      this.musicFileFailed = true;
      this.scheduleNextArpeggio();
    });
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
    filter.frequency.exponentialRampToValueAtTime(650, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, velocity * 0.16),
      startTime + 0.035
    );
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0001, velocity * 0.045),
      startTime + 0.4
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    filter.connect(gain);
    gain.connect(this.masterGain);

    [osc1, osc2].forEach((osc) => {
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    });
  }

  // ==========================================================
  // INSTRUMENT 2: ACOUSTIC GUITAR
  // ==========================================================

  private playGuitar(freq: number, startTime: number, velocity = 0.3): void {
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
    filter.frequency.exponentialRampToValueAtTime(1100, startTime + 1.6);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity * 0.11, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.7);

    filter.connect(gain);
    gain.connect(this.masterGain);

    [osc1, osc2, osc3].forEach((osc) => {
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + 1.75);
    });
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
    const output = this.masterGain;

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
      gain.gain.linearRampToValueAtTime(volume, startTime + 1.4);
      gain.gain.setValueAtTime(volume, startTime + duration - 0.7);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      filter.connect(gain);
      gain.connect(output);

      [osc1, osc2].forEach((osc) => {
        osc.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.05);
      });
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
    const output = this.masterGain;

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
      gain.gain.linearRampToValueAtTime(0.012, startTime + 2);
      gain.gain.setValueAtTime(0.012, startTime + duration - 1);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(output);

      osc.start(startTime);
      lfo.start(startTime);
      osc.stop(startTime + duration + 0.05);
      lfo.stop(startTime + duration + 0.05);
    });
  }

  // ==========================================================
  // INSTRUMENT 5: DELICATE MUSIC BOX
  // ==========================================================

  private playBell(freq: number, startTime: number, velocity = 0.12): void {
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
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.12, startTime + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3);

    filter.connect(gain);
    gain.connect(this.masterGain);

    [osc1, osc2].forEach((osc) => {
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + 3.1);
    });
  }

  // ==========================================================
  // INSTRUMENT 6: SOFT BASS
  // ==========================================================

  private playBass(freq: number, startTime: number, velocity = 0.2): void {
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
    gain.gain.linearRampToValueAtTime(velocity * 0.16, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + 2.6);
  }

  // ==========================================================
  // MAIN ROMANTIC MUSIC ARRANGEMENT (MUSIK CADANGAN)
  // ==========================================================

  private scheduleNextArpeggio = (): void => {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime;
    const chordIndex =
      Math.floor(this.currentStep / 8) % this.chordProgression.length;
    const noteIndex = this.currentStep % 8;
    const chord = this.chordProgression[chordIndex];

    // 1. Felt piano fingerpicking
    this.playPiano(
      chord[this.pianoPattern[noteIndex]],
      now,
      noteIndex === 0 ? 0.66 : 0.38,
      3.5
    );

    // 2. Gentle acoustic guitar
    if (noteIndex % 2 === 0) {
      this.playGuitar(
        chord[this.guitarPattern[noteIndex]],
        now + 0.055,
        noteIndex === 0 ? 0.46 : 0.32
      );
    }

    // 3. Emotional lead melody
    if (this.currentStep % 2 === 0) {
      const melodyNote =
        this.melody[Math.floor(this.currentStep / 2) % this.melody.length];

      if (melodyNote !== null) {
        this.playPiano(melodyNote, now + 0.12, 0.32, 3.2);
      }
    }

    // 4. Strings, bass, ambient pad
    if (noteIndex === 0) {
      this.playStrings([chord[1], chord[3], chord[4]], now, 4.6);
      this.playBass(chord[0], now, 0.52);
      this.playAmbientPad([chord[1], chord[3], chord[5]], now, 5.0);
    }

    // 5. Music box accents
    if (this.currentStep % 16 === 8) {
      this.playBell(chord[4] * 2, now + 0.18, 0.075);
    }
    if (this.currentStep % 32 === 24) {
      this.playBell(chord[5] * 2, now + 0.3, 0.055);
    }

    // 6. Next step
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
      const output = this.masterGain;
      if (!output) return;

      frequencies.forEach((freq, index) => {
        const start = ctx.currentTime + index * spacing;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(output);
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
      "sine", 0.1, 1.5, 0.12
    );
  }

  public playDodgeSqueak(): void {
    try {
      const ctx = this.getContext();
      if (!this.masterGain) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(750, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.18);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // Audio fallback
    }
  }

  public playYesCelebration(): void {
    this.playSequence(
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.51],
      "sine", 0.12, 1.8, 0.14
    );
  }

  public playQuizOptionSound(): void {
    this.playSequence([880, 1320], "sine", 0.075, 0.35, 0.09);
  }

  public playQuizCorrectSound(): void {
    this.playSequence(
      [523.25, 659.25, 783.99, 1046.5],
      "sine", 0.12, 0.8, 0.12
    );
  }

  public playQuizWrongSound(): void {
    this.playSequence([320, 260, 180], "triangle", 0.09, 0.35, 0.12);
  }

  public playConfettiPop(): void {
    this.playSequence(
      [523.25, 659.25, 783.99, 1046.5, 1318.51],
      "sine", 0.1, 1.3, 0.09
    );
  }

  public playButtonClick(): void {
    try {
      const ctx = this.getContext();
      if (!this.masterGain) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(820, now + 0.025);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.07);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Audio fallback
    }
  }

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
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.4);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.15);
      filter.frequency.exponentialRampToValueAtTime(400, now + 0.4);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.42);

      this.playBell(1174.66, now + 0.08, 0.055);
    } catch {
      // Audio fallback
    }
  }

  public playIntenseConfettiRainSound(): void {
    this.playSequence(
      [587.33, 880, 1174.66, 1318.51, 1760, 1567.98, 2093, 1760, 1318.51],
      "sine", 0.095, 0.9, 0.09
    );
  }
}

// ============================================================
// GLOBAL AUDIO INSTANCE
// ============================================================

export const romanticAudio = new RomanticAudioManager();