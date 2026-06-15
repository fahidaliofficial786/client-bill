/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class AudioActiveSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private activeIntervals: number[] = [];
  private activeNodes: { stop: () => void }[] = [];
  private currentPlayType: 'glacier' | 'icicle' | 'hare' | null = null;
  private startTime: number = 0;
  private durationSeconds: number = 0;
  private timerId: number | null = null;
  private onTimeUpdateCallback: ((time: number, total: number) => void) | null = null;

  constructor() {}

  private initContext() {
    if (!this.ctx) {
      // Support standard or absolute web audio context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      this.masterGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    
    // Resume context if suspended (common browser policy auto-mute)
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    this.initContext();
    return this.analyser;
  }

  public isPlaying(): boolean {
    return this.currentPlayType !== null;
  }

  public getPlayingType(): 'glacier' | 'icicle' | 'hare' | null {
    return this.currentPlayType;
  }

  public stop() {
    this.currentPlayType = null;
    
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    // Fade out elegantly before stopping fully
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.3);
    }

    // Stop and clear all active synthesizers
    setTimeout(() => {
      this.activeNodes.forEach(node => {
        try {
          node.stop();
        } catch (e) {
          // ignore already stopped nodes
        }
      });
      this.activeNodes = [];

      this.activeIntervals.forEach(id => clearInterval(id));
      this.activeIntervals = [];
    }, 350);
  }

  public play(
    type: 'glacier' | 'icicle' | 'hare',
    onTimeUpdate: (current: number, total: number) => void
  ) {
    this.stop(); // Stop any currently playing track
    this.initContext();
    
    if (!this.ctx || !this.masterGain) return;

    this.currentPlayType = type;
    this.startTime = this.ctx.currentTime;
    this.onTimeUpdateCallback = onTimeUpdate;

    // Set Master volume and fade in
    this.masterGain.gain.setValueAtTime(0, this.startTime);
    this.masterGain.gain.linearRampToValueAtTime(0.8, this.startTime + 0.5);

    switch (type) {
      case 'glacier':
        this.durationSeconds = 178; // 2:58
        this.startGlacierSymphony();
        break;
      case 'icicle':
        this.durationSeconds = 59; // 0:59
        this.startIcicleDrips();
        break;
      case 'hare':
        this.durationSeconds = 185; // 3:05
        this.startMountainHareEcho();
        break;
    }

    // Setup timer simulation for playback progress bar
    let elapsed = 0;
    this.timerId = window.setInterval(() => {
      elapsed += 1;
      if (elapsed >= this.durationSeconds) {
        this.stop();
        if (this.onTimeUpdateCallback) {
          this.onTimeUpdateCallback(this.durationSeconds, this.durationSeconds);
        }
      } else {
        if (this.onTimeUpdateCallback) {
          this.onTimeUpdateCallback(elapsed, this.durationSeconds);
        }
      }
    }, 1000);

    // Initial trigger
    onTimeUpdate(0, this.durationSeconds);
  }

  /**
   * THE SINGING GLACIER Synthesizer:
   * Ambient cold synthesizer with wind, deep glacier cracking, and a poignant violin-like melody
   */
  private startGlacierSymphony() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const master = this.masterGain;

    // 1. Deep Glacier Crack/Rub Rumble
    const rumbleOsc = ctx.createOscillator();
    const rumbleGain = ctx.createGain();
    const rumbleFilter = ctx.createBiquadFilter();

    rumbleOsc.type = 'sawtooth';
    rumbleOsc.frequency.setValueAtTime(55, ctx.currentTime); // Low A

    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.setValueAtTime(90, ctx.currentTime);

    rumbleGain.gain.setValueAtTime(0.15, ctx.currentTime);

    // Add filter sweep LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08; // very slow
    lfoGain.gain.value = 30; // depth

    lfo.connect(lfoGain);
    lfoGain.connect(rumbleFilter.frequency);
    lfo.start();

    rumbleOsc.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(master);
    rumbleOsc.start();

    this.activeNodes.push({ stop: () => { rumbleOsc.stop(); lfo.stop(); } });

    // 2. Wind synthesis / Cold atmospheric noise
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.Q.setValueAtTime(8.0, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.12, ctx.currentTime);

    // Dynamic wind modulation
    const windLfo = ctx.createOscillator();
    const windLfoGain = ctx.createGain();
    windLfo.frequency.value = 0.15; // slow gusts
    windLfoGain.gain.value = 350; // frequency swing

    windLfo.connect(windLfoGain);
    windLfoGain.connect(noiseFilter.frequency);
    windLfo.start();

    noiseFilter.frequency.setValueAtTime(600, ctx.currentTime);

    noiseNode.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noiseNode.start();

    this.activeNodes.push({ stop: () => { noiseNode.stop(); windLfo.stop(); } });

    // 3. Floating Crystalline twinkles (glacier ice refraction)
    const playTwinkle = () => {
      if (this.currentPlayType !== 'glacier' || !ctx) return;
      const tOsc = ctx.createOscillator();
      const tGain = ctx.createGain();
      const delay = ctx.createDelay();
      const delayGain = ctx.createGain();

      const notes = [1046.50, 1174.66, 1318.51, 1567.98, 1760.00, 2093.00]; // high pentatonic notes C6 - C7
      const randomFreq = notes[Math.floor(Math.random() * notes.length)];
      
      tOsc.type = 'sine';
      tOsc.frequency.setValueAtTime(randomFreq, ctx.currentTime);

      const now = ctx.currentTime;
      tGain.gain.setValueAtTime(0, now);
      tGain.gain.linearRampToValueAtTime(0.08, now + 0.05);
      tGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      // Create a nice echo delay for crystalline space
      delay.delayTime.value = 0.3;
      delayGain.gain.value = 0.4;

      tOsc.connect(tGain);
      tGain.connect(master);
      
      tGain.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(master);

      tOsc.start();
      tOsc.stop(now + 2.0);
    };

    const twinkleInterval = window.setInterval(playTwinkle, 2200);
    this.activeIntervals.push(twinkleInterval);
    // Initial triggers
    setTimeout(playTwinkle, 200);
    setTimeout(playTwinkle, 1200);

    // 4. Poignant, beautiful Solo Violin melody (representing Bill's score + Helen Mort's poetic atmosphere)
    // We compose a beautiful modal melody inspired by glaciers
    const melodyNotes = [
      // Phrase 1
      { note: 220.00, dur: 3.5 },  // A3
      { note: 261.63, dur: 2.5 },  // C4
      { note: 293.66, dur: 3.0 },  // D4
      { note: 329.63, dur: 5.0 },  // E4
      // Phrase 2
      { note: 329.63, dur: 2.0 },  // E4
      { note: 392.00, dur: 2.0 },  // G4
      { note: 440.00, dur: 4.0 },  // A4
      { note: 392.00, dur: 2.0 },  // G4
      { note: 329.63, dur: 4.0 },  // E4
      // Phrase 3
      { note: 293.66, dur: 2.5 },  // D4
      { note: 329.63, dur: 2.5 },  // E4
      { note: 261.63, dur: 4.0 },  // C4
      { note: 220.00, dur: 6.0 },  // A3
    ];

    let currentMelodyIdx = 0;
    const playMelodyNote = () => {
      if (this.currentPlayType !== 'glacier' || !ctx) return;
      const now = ctx.currentTime;
      const n = melodyNotes[currentMelodyIdx];
      
      const vOsc1 = ctx.createOscillator();
      const vOsc2 = ctx.createOscillator(); // detuned second voice for rich acoustic quality
      const vGain = ctx.createGain();
      const vFilter = ctx.createBiquadFilter();

      // Violin has a lot of harmonics (triangle works nicely when low-passed)
      vOsc1.type = 'triangle';
      vOsc1.frequency.setValueAtTime(n.note, now);

      vOsc2.type = 'sawtooth'; // light sawtooth adds teeth
      vOsc2.frequency.setValueAtTime(n.note + 1.5, now); // light chorus detune

      // Vibrato (violin finger wobble)
      const vibLfo = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vibLfo.frequency.value = 5.8; // vibrato speed 5.8Hz
      vibGain.gain.value = n.note * 0.015; // vibrato depth (1.5%)
      
      vibLfo.connect(vibGain);
      vibGain.connect(vOsc1.frequency);
      vibGain.connect(vOsc2.frequency);
      vibLfo.start();

      vFilter.type = 'lowpass';
      vFilter.frequency.setValueAtTime(800, now);
      vFilter.Q.setValueAtTime(1.0, now);

      vGain.gain.setValueAtTime(0, now);
      vGain.gain.linearRampToValueAtTime(0.18, now + 0.4); // gentle bow attack
      vGain.gain.setValueAtTime(0.18, now + n.dur - 0.5);
      vGain.gain.exponentialRampToValueAtTime(0.001, now + n.dur); // bow release

      vOsc1.connect(vFilter);
      vOsc2.connect(vFilter);
      vFilter.connect(vGain);
      vGain.connect(master);

      vOsc1.start();
      vOsc2.start();
      
      const nodeTimeouts = { 
        stop: () => { 
          try {
            vOsc1.stop(); 
            vOsc2.stop(); 
            vibLfo.stop();
          } catch(e) {}
        } 
      };
      
      this.activeNodes.push(nodeTimeouts);
      
      // Schedule next note
      const playNextTimeout = setTimeout(() => {
        // remove self from active nodes list
        const idx = this.activeNodes.indexOf(nodeTimeouts);
        if (idx > -1) this.activeNodes.splice(idx, 1);
        
        currentMelodyIdx = (currentMelodyIdx + 1) % melodyNotes.length;
        playMelodyNote();
      }, n.dur * 1000);

      this.activeIntervals.push(playNextTimeout as any);
    };

    // Kickoff violin
    playMelodyNote();
  }

  /**
   * ICICLE Synthesizer:
   * Delicate, staccato, crystalline music for keyed glockenspiel and strings
   */
  private startIcicleDrips() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const master = this.masterGain;

    // String drone foundation
    const pad1 = ctx.createOscillator();
    const pad2 = ctx.createOscillator();
    const padGain = ctx.createGain();
    const padFilter = ctx.createBiquadFilter();

    pad1.type = 'triangle';
    pad1.frequency.setValueAtTime(196.00, ctx.currentTime); // G3

    pad2.type = 'sine';
    pad2.frequency.setValueAtTime(293.66, ctx.currentTime); // D4

    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(400, ctx.currentTime);

    padGain.gain.setValueAtTime(0.22, ctx.currentTime);

    pad1.connect(padFilter);
    pad2.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(master);

    pad1.start();
    pad2.start();
    this.activeNodes.push({ stop: () => { pad1.stop(); pad2.stop(); } });

    // Crystalline Drips
    const dripNotes = [
      523.25, 587.33, 659.25, 783.99, 880.00,  // C5 - A5
      1046.50, 1174.66, 1318.51, 1567.98       // C6 - G6
    ];

    const playDrip = () => {
      if (this.currentPlayType !== 'icicle' || !ctx) return;
      const dripOsc1 = ctx.createOscillator();
      const dripOsc2 = ctx.createOscillator();
      const dripGain = ctx.createGain();

      const baseFreq = dripNotes[Math.floor(Math.random() * dripNotes.length)];
      
      // Sine wave for pure bell tone
      dripOsc1.type = 'sine';
      dripOsc1.frequency.setValueAtTime(baseFreq, ctx.currentTime);

      // Metally key element (fm multiplier or octave sine)
      dripOsc2.type = 'sine';
      dripOsc2.frequency.setValueAtTime(baseFreq * 2.01, ctx.currentTime); // slightly detuned octave

      const now = ctx.currentTime;
      dripGain.gain.setValueAtTime(0, now);
      dripGain.gain.linearRampToValueAtTime(0.08, now + 0.002); // instant attack
      dripGain.gain.setValueAtTime(0.08, now + 0.03); // very brief pluck hold
      dripGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6); // very quick decay

      // Route through high-end space delay echo
      const dripDelay = ctx.createDelay();
      const dripDelayVolume = ctx.createGain();
      dripDelay.delayTime.value = 0.25;
      dripDelayVolume.gain.value = 0.45;

      dripOsc1.connect(dripGain);
      dripOsc2.connect(dripGain);
      dripGain.connect(master);

      dripGain.connect(dripDelay);
      dripDelay.connect(dripDelayVolume);
      dripDelayVolume.connect(master);

      dripOsc1.start();
      dripOsc2.start();

      dripOsc1.stop(now + 1.2);
      dripOsc2.stop(now + 1.2);
    };

    // Fast-paced icicle drippings
    const dripInterval = window.setInterval(playDrip, 450);
    this.activeIntervals.push(dripInterval);
    playDrip();
  }

  /**
   * MOUNTAIN HARE Synthesizer:
   * Highland french horns swelling, warm breeze, and an soaring pastoral flute melody in the Cairngorms
   */
  private startMountainHareEcho() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const master = this.masterGain;

    // Warm French Horn drone
    const horn1 = ctx.createOscillator();
    const horn2 = ctx.createOscillator();
    const hornGain = ctx.createGain();
    const hornFilter = ctx.createBiquadFilter();

    horn1.type = 'sawtooth';
    horn1.frequency.setValueAtTime(146.83, ctx.currentTime); // D3
    horn2.type = 'triangle';
    horn2.frequency.setValueAtTime(220.00, ctx.currentTime); // A3

    hornFilter.type = 'lowpass';
    hornFilter.frequency.setValueAtTime(180, ctx.currentTime); // heavily filtered sawtooth sounds like french horn

    hornGain.gain.setValueAtTime(0, ctx.currentTime);
    hornGain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 3.0); // slow swell

    horn1.connect(hornFilter);
    horn2.connect(hornFilter);
    hornFilter.connect(hornGain);
    hornGain.connect(master);

    horn1.start();
    horn2.start();
    this.activeNodes.push({ stop: () => { horn1.stop(); horn2.stop(); } });

    // Dynamic Horn chord swells
    const playHornSwell = () => {
      if (this.currentPlayType !== 'hare' || !ctx) return;
      const t = ctx.currentTime;
      // sweep horn filter frequency slightly for swelling motion
      hornFilter.frequency.cancelScheduledValues(t);
      hornFilter.frequency.setValueAtTime(hornFilter.frequency.value, t);
      hornFilter.frequency.linearRampToValueAtTime(280, t + 4.0);
      hornFilter.frequency.exponentialRampToValueAtTime(180, t + 8.0);
    };
    const hornSwellInterval = window.setInterval(playHornSwell, 9000);
    this.activeIntervals.push(hornSwellInterval);
    setTimeout(playHornSwell, 500);

    // Flute melody
    const fluteMelody = [
      { note: 440.00, dur: 4.0 },  // A4
      { note: 493.88, dur: 2.0 },  // B4
      { note: 587.33, dur: 3.5 },  // D5
      { note: 659.25, dur: 2.5 },  // E5
      { note: 783.99, dur: 6.0 },  // G5
      { note: 659.25, dur: 3.0 },  // E5
      { note: 587.33, dur: 5.0 },  // D5
      { note: 440.00, dur: 8.0 },  // A4
    ];

    let fluteIdx = 0;
    const playFluteNote = () => {
      if (this.currentPlayType !== 'hare' || !ctx) return;
      const now = ctx.currentTime;
      const n = fluteMelody[fluteIdx];

      const fOsc = ctx.createOscillator();
      const fGain = ctx.createGain();
      const fFilter = ctx.createBiquadFilter();

      fOsc.type = 'sine'; // Flutes are very close to pure sines
      fOsc.frequency.setValueAtTime(n.note, now);

      // Flute tremolo / air puff vibrato
      const fluteLfo = ctx.createOscillator();
      const fluteLfoGain = ctx.createGain();
      fluteLfo.frequency.value = 5.2; // 5.2Hz
      fluteLfoGain.gain.value = 0.04; // amplitude modulation depth

      // We connect LFO to a separate gain node for direct volume modulation
      const fAmpGain = ctx.createGain();
      fAmpGain.gain.setValueAtTime(1.0, now);
      fluteLfo.connect(fluteLfoGain);
      fluteLfoGain.connect(fAmpGain.gain);
      fluteLfo.start();

      fFilter.type = 'lowpass';
      fFilter.frequency.setValueAtTime(1200, now);

      fGain.gain.setValueAtTime(0, now);
      fGain.gain.linearRampToValueAtTime(0.18, now + 0.3); // soft wind attack
      fGain.gain.setValueAtTime(0.18, now + n.dur - 0.6);
      fGain.gain.exponentialRampToValueAtTime(0.0001, now + n.dur);

      fOsc.connect(fAmpGain);
      fAmpGain.connect(fFilter);
      fFilter.connect(fGain);
      fGain.connect(master);

      fOsc.start();

      const fNodes = {
        stop: () => {
          try {
            fOsc.stop();
            fluteLfo.stop();
          } catch(e){}
        }
      };
      this.activeNodes.push(fNodes);

      const fluteTimeout = setTimeout(() => {
        const idx = this.activeNodes.indexOf(fNodes);
        if (idx > -1) this.activeNodes.splice(idx, 1);
        fluteIdx = (fluteIdx + 1) % fluteMelody.length;
        playFluteNote();
      }, n.dur * 1000);

      this.activeIntervals.push(fluteTimeout as any);
    };

    // Kickoff flute melody
    playFluteNote();
  }
}

export const audioActiveSynth = new AudioActiveSynth();
export default audioActiveSynth;
