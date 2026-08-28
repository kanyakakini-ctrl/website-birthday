/**
 * Audio Player utility with dual capability:
 * 1. Native HTML5 Audio element for `/assets/music/birthday.mp3`
 * 2. Sweet Web Audio Synthesizer playing a music box "Happy Birthday" lullaby if MP3 is missing
 * 3. Cute interactive Sound Effects (SFX): pops, chimes, unboxings, magic sparkles
 */

class BirthdayMusicPlayer {
  constructor() {
    this.audioElement = null;
    this.audioCtx = null;
    this.isPlaying = false;
    this.melodyTimer = null;
    this.isSynth = false;
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  init(audioSrc = '/assets/music/birthday.mp3') {
    if (this.audioElement) return;

    this.audioElement = new Audio(audioSrc);
    this.audioElement.loop = true;
    this.audioElement.volume = 0.45;

    // Handle error when file is missing
    this.audioElement.onerror = () => {
      console.log('Audio file not found or unsupported. Falling back to web audio music box.');
      this.isSynth = true;
    };
  }

  play() {
    this.isPlaying = true;
    if (this.audioElement && !this.isSynth) {
      this.audioElement.play().catch(() => {
        this.playSynthesizedMelody();
      });
    } else {
      this.playSynthesizedMelody();
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.audioElement) {
      this.audioElement.pause();
    }
    if (this.melodyTimer) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  // --- Cute Interactive Sound Effects (SFX) ---

  // Keypad click / bubble pop
  playPop(freq = 440) {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // ignore
    }
  }

  // Magic chime for unlock success & congratulations
  playChime() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.09);

        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.09);
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + idx * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.09 + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.09);
        osc.stop(ctx.currentTime + idx * 0.09 + 0.5);
      });
    } catch (e) {
      // ignore
    }
  }

  // Cute gift unboxing sparkle sound
  playUnbox() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const notes = [440, 554.37, 659.25, 880, 1108.73];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);

        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.06 + 0.4);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.06);
        osc.stop(ctx.currentTime + idx * 0.06 + 0.4);
      });
    } catch (e) {
      // ignore
    }
  }

  // Sweet music-box "Happy Birthday" synth
  playSynthesizedMelody() {
    if (!this.isPlaying) return;

    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      // Notes frequencies for Happy Birthday melody
      const notes = [
        { f: 261.63, d: 350 }, // G4
        { f: 261.63, d: 250 }, // G4
        { f: 293.66, d: 600 }, // A4
        { f: 261.63, d: 600 }, // G4
        { f: 349.23, d: 600 }, // C5
        { f: 329.63, d: 1000 }, // B4
        { pause: 300 },

        { f: 261.63, d: 350 }, // G4
        { f: 261.63, d: 250 }, // G4
        { f: 293.66, d: 600 }, // A4
        { f: 261.63, d: 600 }, // G4
        { f: 392.00, d: 600 }, // D5
        { f: 349.23, d: 1000 }, // C5
        { pause: 300 },

        { f: 261.63, d: 350 }, // G4
        { f: 261.63, d: 250 }, // G4
        { f: 523.25, d: 600 }, // G5
        { f: 440.00, d: 600 }, // E5
        { f: 349.23, d: 600 }, // C5
        { f: 329.63, d: 600 }, // B4
        { f: 293.66, d: 1000 }, // A4
        { pause: 300 },

        { f: 466.16, d: 350 }, // F5
        { f: 466.16, d: 250 }, // F5
        { f: 440.00, d: 600 }, // E5
        { f: 349.23, d: 600 }, // C5
        { f: 392.00, d: 600 }, // D5
        { f: 349.23, d: 1200 }, // C5
        { pause: 1500 }
      ];

      let noteIndex = 0;

      const playNextNote = () => {
        if (!this.isPlaying) return;

        const item = notes[noteIndex];
        if (!item) {
          noteIndex = 0;
          this.melodyTimer = setTimeout(playNextNote, 1000);
          return;
        }

        if (item.pause) {
          noteIndex++;
          this.melodyTimer = setTimeout(playNextNote, item.pause);
          return;
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Music box / Celesta timbre (sine + slight harmonics)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(item.f * 1.5, ctx.currentTime);

        // Soft bell envelope
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (item.d / 1000));

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + (item.d / 1000) + 0.05);

        noteIndex++;
        this.melodyTimer = setTimeout(playNextNote, item.d * 0.85);
      };

      playNextNote();
    } catch (e) {
      console.warn('Synth playback failed:', e);
    }
  }
}

export const musicPlayer = new BirthdayMusicPlayer();
