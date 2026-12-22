// Synthesized sound effects — pure WebAudio, no asset files.

export type MusicMode = 'intro' | 'explore' | 'boss' | 'revenant';

class Sfx {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  /** Every source feeding the beam, so beamOff can stop all of them. */
  private beamNodes: Array<OscillatorNode | AudioBufferSourceNode> = [];
  private beamGain: GainNode | null = null;

  // ------- background music (procedural, scheduled ahead in small windows)
  private musicGain: GainNode | null = null;
  /** Pads and melody go through this: gentle lowpass, then reverb + dry. */
  private musicVoice: AudioNode | null = null;
  private musicFilter: BiquadFilterNode | null = null;
  private musicTimer: number | null = null;
  /** Panners reused per voice role so the mix has width without churn. */
  private panL: StereoPannerNode | null = null;
  private panR: StereoPannerNode | null = null;
  private nextBarTime = 0;
  private barIndex = 0;
  private musicMode: MusicMode = 'intro';
  private requestedMode: MusicMode = 'intro';
  private sfxVolume = 0.4;
  private musicVolume = 0.145;
  private lowHealth = false;

  // must be called from a user gesture (deploy click)
  ensure(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    this.ctx = new AudioContext();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.sfxVolume;
    this.master.connect(this.ctx.destination);
  }

  /**
   * A synthetic room. Exponentially decaying noise, slightly different per
   * channel so the tail is stereo — cheaper and smaller than shipping an
   * impulse response file, and this score only needs space, not a real hall.
   */
  private reverbImpulse(seconds: number, decay: number): AudioBuffer {
    const ctx = this.ctx!;
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < n; i++) {
        // a touch of early smear on the front so it does not sound like a gate
        const t = i / n;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (t < 0.02 ? t / 0.02 : 1);
      }
    }
    return buf;
  }

  private noiseBuffer(dur: number): AudioBuffer {
    const ctx = this.ctx!;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  private env(gain: GainNode, t0: number, peak: number, dur: number): void {
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  }

  laser(): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(950, t);
    o.frequency.exponentialRampToValueAtTime(180, t + 0.16);
    const g = ctx.createGain();
    this.env(g, t, 0.25, 0.18);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.2);
  }

  swing(): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(0.35);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(1400, t + 0.18);
    f.frequency.exponentialRampToValueAtTime(400, t + 0.32);
    f.Q.value = 2.5;
    const g = ctx.createGain();
    this.env(g, t, 0.5, 0.34);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
  }

  explode(size: number, vol = 1): void {
    if (!this.ctx || vol <= 0) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const dur = 0.35 + size * 0.45;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(dur);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(900 + size * 600, t);
    f.frequency.exponentialRampToValueAtTime(80, t + dur);
    const g = ctx.createGain();
    this.env(g, t, (0.25 + size * 0.45) * vol, dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    // sub thump
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(28, t + 0.3);
    const g2 = ctx.createGain();
    this.env(g2, t, (0.4 + size * 0.3) * vol, 0.32);
    o.connect(g2).connect(this.master);
    o.start(t);
    o.stop(t + 0.35);
  }

  thud(): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(35, t + 0.25);
    const g = ctx.createGain();
    this.env(g, t, 0.5, 0.28);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.3);
  }

  impact(strength = 1, weakPoint = false): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const hit = ctx.createBufferSource();
    hit.buffer = this.noiseBuffer(0.14);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = weakPoint ? 1800 : 720;
    filter.Q.value = weakPoint ? 1.8 : 0.8;
    const gain = ctx.createGain();
    this.env(gain, t, Math.min(0.65, 0.22 + strength * 0.25), 0.13);
    hit.connect(filter).connect(gain).connect(this.master);
    hit.start(t);

    const body = ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(weakPoint ? 240 : 105, t);
    body.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    const bodyGain = ctx.createGain();
    this.env(bodyGain, t, Math.min(0.55, 0.18 + strength * 0.22), 0.18);
    body.connect(bodyGain).connect(this.master);
    body.start(t);
    body.stop(t + 0.2);
  }

  rocket(vol = 1): void {
    if (!this.ctx || vol <= 0.04) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 900;
    const g = ctx.createGain();
    this.env(g, t, 0.22 * vol, 0.5);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
  }

  zap(vol = 1): void {
    if (!this.ctx || vol <= 0.04) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(2400, t);
    o.frequency.exponentialRampToValueAtTime(120, t + 0.22);
    const g = ctx.createGain();
    this.env(g, t, 0.35 * vol, 0.24);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.26);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(0.2);
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 2000;
    const g2 = ctx.createGain();
    this.env(g2, t, 0.25 * vol, 0.18);
    src.connect(f).connect(g2).connect(this.master);
    src.start(t);
  }

  roar(): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 1.1);
    const vib = ctx.createOscillator();
    vib.frequency.value = 9;
    const vibGain = ctx.createGain();
    vibGain.gain.value = 22;
    vib.connect(vibGain).connect(o.frequency);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 500;
    const g = ctx.createGain();
    this.env(g, t, 0.55, 1.15);
    o.connect(f).connect(g).connect(this.master);
    o.start(t); vib.start(t);
    o.stop(t + 1.2); vib.stop(t + 1.2);
  }

  jingle(): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [523, 659, 784, 1047].forEach((freq, i) => {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = freq;
      const g = ctx.createGain();
      this.env(g, t + i * 0.12, 0.3, 0.5);
      o.connect(g).connect(this.master);
      o.start(t + i * 0.12);
      o.stop(t + i * 0.12 + 0.55);
    });
  }

  /**
   * A laser, not a flamethrower. The previous pass built a roaring energy
   * stream — heavy noise bed, low sub, slow filter sweep — which is the wrong
   * family of sound: that reads as fire or plasma exhaust. A laser is thin,
   * bright and electronic. Almost no noise, a high steady tone with a fast
   * shimmer on it, a ringing harmonic above, and an ignition that snaps up in
   * pitch rather than swelling.
   */
  beamOn(): void {
    if (!this.ctx || this.beamNodes.length) return;
    const ctx = this.ctx, t = ctx.currentTime;

    this.beamGain = ctx.createGain();
    this.beamGain.gain.setValueAtTime(0.0001, t);
    this.beamGain.gain.exponentialRampToValueAtTime(0.26, t + 0.03); // snaps on
    this.beamGain.connect(this.master);

    // a narrow resonant peak is what gives a laser its "singing" quality
    const tone = ctx.createBiquadFilter();
    tone.type = 'bandpass';
    tone.frequency.value = 1500;
    tone.Q.value = 3.2;
    tone.connect(this.beamGain);

    // the core: a bright square, pitched high, snapping up as it fires
    const core = ctx.createOscillator();
    core.type = 'square';
    core.frequency.setValueAtTime(420, t);
    core.frequency.exponentialRampToValueAtTime(880, t + 0.05);
    const coreGain = ctx.createGain();
    coreGain.gain.value = 0.3;
    core.connect(coreGain).connect(tone);
    core.start(t);
    this.beamNodes.push(core);

    // a ringing harmonic a fifth above, detuned just enough to beat against it
    const ring = ctx.createOscillator();
    ring.type = 'sawtooth';
    ring.frequency.setValueAtTime(630, t);
    ring.frequency.exponentialRampToValueAtTime(1320, t + 0.05);
    ring.detune.value = 11;
    const ringGain = ctx.createGain();
    ringGain.gain.value = 0.16;
    ring.connect(ringGain).connect(tone);
    ring.start(t);
    this.beamNodes.push(ring);

    // fast shimmer on the pitch — the electronic warble that says "energy"
    const shimmer = ctx.createOscillator();
    shimmer.frequency.value = 24;
    const shimmerAmt = ctx.createGain();
    shimmerAmt.gain.value = 26;
    shimmer.connect(shimmerAmt);
    shimmerAmt.connect(core.frequency);
    shimmerAmt.connect(ring.frequency);
    shimmer.start(t);
    this.beamNodes.push(shimmer);

    // and a slow sweep of the resonant peak so it is not a dead sine
    const sweep = ctx.createOscillator();
    sweep.frequency.value = 3.1;
    const sweepAmt = ctx.createGain();
    sweepAmt.gain.value = 420;
    sweep.connect(sweepAmt).connect(tone.frequency);
    sweep.start(t);
    this.beamNodes.push(sweep);

    // a whisper of high noise for the crackle at the beam's edge — a tenth of
    // what the energy-stream version used, so it stays a laser
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer(2);
    noise.loop = true;
    const hiss = ctx.createBiquadFilter();
    hiss.type = 'highpass';
    hiss.frequency.value = 4200;
    const hissGain = ctx.createGain();
    hissGain.gain.value = 0.035;
    noise.connect(hiss).connect(hissGain).connect(this.beamGain);
    noise.start(t);
    this.beamNodes.push(noise);
  }

  // ------------------------------------------------------------- music

  // Adaptive score. Every mode shares the scheduler, but has its own tempo,
  // harmony, rhythm and instrumentation so transitions feel musical rather
  // than like the same loop merely playing faster.
  startMusic(mode: MusicMode = 'intro'): void {
    if (!this.ctx) return;
    if (this.musicTimer !== null) {
      this.requestedMode = mode;
      return;
    }
    this.musicMode = this.requestedMode = mode;
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicVolume;
    // A gentle mastering stage glues the large boss stack together and keeps
    // bright stingers from jumping out above effects. This is deliberately
    // mild compression, not loudness maximisation.
    const masterComp = this.ctx.createDynamicsCompressor();
    masterComp.threshold.value = -20;
    masterComp.knee.value = 16;
    masterComp.ratio.value = 3;
    masterComp.attack.value = 0.018;
    masterComp.release.value = 0.28;
    this.musicGain.connect(masterComp).connect(this.ctx.destination);

    // Every note used to run bare into the output, which is why the score read
    // as a chiptune: raw oscillators with no room around them. Pads and melody
    // now go through a soft lowpass into a parallel reverb, so chords bloom and
    // decay instead of stopping dead at the end of the bar.
    const ctx = this.ctx;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 3200;
    tone.Q.value = 0.4;
    this.musicFilter = tone;
    const dry = ctx.createGain();
    dry.gain.value = 0.78;
    const wet = ctx.createGain();
    wet.gain.value = 0.42;
    const verb = ctx.createConvolver();
    verb.buffer = this.reverbImpulse(2.6, 2.4);
    tone.connect(dry).connect(this.musicGain);
    tone.connect(verb).connect(wet).connect(this.musicGain);
    this.musicVoice = tone; // entry point for every musical (non-drum) voice
    this.panL = ctx.createStereoPanner();
    this.panL.pan.value = -0.35;
    this.panL.connect(tone);
    this.panR = ctx.createStereoPanner();
    this.panR.pan.value = 0.35;
    this.panR.connect(tone);
    this.nextBarTime = this.ctx.currentTime + 0.1;
    this.barIndex = 0;
    // lookahead scheduler: top up whenever less than 2 bars are queued
    this.musicTimer = window.setInterval(() => this.scheduleMusic(), 250);
  }

  setMusicIntensity(v: number): void {
    this.setMusicMode(v > 0.5 ? 'boss' : 'explore');
  }

  setMusicMode(mode: MusicMode): void {
    this.requestedMode = mode;
  }

  setVolumes(music: number, effects: number): void {
    this.musicVolume = Math.max(0, Math.min(1, music)) * 0.24;
    this.sfxVolume = Math.max(0, Math.min(1, effects)) * 0.65;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.sfxVolume, t, 0.04);
    if (this.musicGain) {
      const duck = this.lowHealth ? 0.72 : 1;
      this.musicGain.gain.setTargetAtTime(this.musicVolume * duck, t, 0.18);
    }
  }

  setLowHealth(on: boolean): void {
    if (this.lowHealth === on) return;
    this.lowHealth = on;
    if (!this.ctx || !this.musicGain) return;
    this.musicGain.gain.setTargetAtTime(this.musicVolume * (on ? 0.72 : 1), this.ctx.currentTime, 0.35);
    if (on) this.warningPulse();
  }

  /** Something giving way underfoot: a tree's crack and rustle, or a post. */
  crunch(tree: boolean): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime, dur = tree ? 0.34 : 0.14;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(dur);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = tree ? 0.7 : 3;
    f.frequency.setValueAtTime(tree ? 2600 : 1500, t);
    f.frequency.exponentialRampToValueAtTime(tree ? 700 : 420, t + dur);
    const g = ctx.createGain();
    this.env(g, t, tree ? 0.2 : 0.16, dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
  }

  footstep(weight = 1): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(72, t);
    o.frequency.exponentialRampToValueAtTime(32, t + 0.12);
    const g = ctx.createGain();
    this.env(g, t, 0.18 * weight, 0.14);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.16);
  }

  servo(vol = 1): void {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'triangle';
    o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.09);
    const g = ctx.createGain(); this.env(g, t, 0.06 * vol, 0.1);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.12);
  }

  bossStinger(dark = false): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = dark ? [55, 77.78, 58.27] : [73.42, 110, 146.83];
    notes.forEach((f, i) => this.note(f, t + i * 0.13, 0.75, dark ? 'sawtooth' : 'triangle', 0.18, this.master));
    this.drum(t, 0.28, false, this.master);
  }

  phaseStinger(final = false): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [146.83, 174.61, final ? 293.66 : 220].forEach((f, i) =>
      this.note(f, t + i * 0.08, 0.4, 'sawtooth', 0.12, this.master));
  }

  victoryStinger(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [220, 277.18, 329.63, 440].forEach((f, i) =>
      this.note(f, t + i * 0.14, 0.65, 'triangle', 0.16, this.master));
  }

  private warningPulse(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) this.note(82.41, t + i * 0.22, 0.12, 'square', 0.06, this.master);
  }

  private scheduleMusic(): void {
    const ctx = this.ctx!;
    const barLen = this.barLength(this.musicMode);
    while (this.nextBarTime < ctx.currentTime + barLen * 2) {
      // Quantize score changes to bar lines: no chopped notes or abrupt tempo
      // jumps, but the new encounter identity arrives within one phrase.
      if (this.musicMode !== this.requestedMode) {
        const previous = this.musicMode;
        this.musicMode = this.requestedMode;
        this.barIndex = 0;
        this.scheduleTransition(previous, this.musicMode, this.nextBarTime);
      }
      const activeLen = this.barLength(this.musicMode);
      this.scheduleBar(this.nextBarTime, activeLen);
      this.nextBarTime += activeLen;
      this.barIndex++;
    }
  }

  private barLength(mode: MusicMode): number {
    if (mode === 'boss') return 1.35;
    if (mode === 'revenant') return 1.72;
    if (mode === 'intro') return 2.4;
    return 2.05;
  }

  /**
   * `attack` is what separates a pad from a pluck. Everything used to reach
   * full level in 40ms regardless of role, so sustained chords started with
   * the same click as a lead note and the whole score read as one instrument.
   * `detune` in cents thickens a voice against its own unison.
   */
  private note(
    freq: number, t: number, dur: number, type: OscillatorType, peak: number, out: AudioNode,
    attack = 0.04, detune = 0,
  ): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (detune) o.detune.value = detune;
    const g = ctx.createGain();
    const a = Math.min(attack, dur * 0.5);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    // hold briefly at level, then a long tail — an instant decay from the peak
    // is why sustained notes sounded like they were being switched off
    g.gain.setValueAtTime(peak, t + Math.min(dur * 0.55, a + dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + dur + 0.08);
  }

  private drum(t: number, peak: number, bright: boolean, out: GainNode): void {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(bright ? 0.11 : 0.2);
    const filter = ctx.createBiquadFilter();
    filter.type = bright ? 'highpass' : 'lowpass';
    filter.frequency.value = bright ? 2600 : 240;
    const gain = ctx.createGain();
    this.env(gain, t, peak, bright ? 0.1 : 0.18);
    src.connect(filter).connect(gain).connect(out);
    src.start(t);
  }

  /** A score change gets its own breath and tonal sweep. Without this, a boss
   * encounter technically changed music on the beat but still felt like an
   * oscillator preset being swapped. */
  private scheduleTransition(from: MusicMode, to: MusicMode, t: number): void {
    const out = this.musicGain!;
    const target = this.musicVolume * (this.lowHealth ? 0.72 : 1);
    out.gain.cancelScheduledValues(t);
    out.gain.setValueAtTime(Math.max(0.0001, target), t);
    out.gain.exponentialRampToValueAtTime(Math.max(0.0001, target * 0.62), t + 0.12);
    out.gain.exponentialRampToValueAtTime(Math.max(0.0001, target), t + 0.72);
    if (this.musicFilter) {
      const f = this.musicFilter.frequency;
      f.cancelScheduledValues(t);
      f.setValueAtTime(from === 'revenant' ? 2100 : 3200, t);
      f.exponentialRampToValueAtTime(to === 'revenant' ? 1500 : to === 'boss' ? 4200 : 3000, t + 0.58);
    }
    const dark = to === 'revenant';
    const combat = to === 'boss' || dark;
    if (combat) {
      const root = dark ? 55 : 73.42;
      this.note(root, t, 0.72, dark ? 'sawtooth' : 'triangle', 0.1, out, 0.025);
      this.note(root * (dark ? Math.SQRT2 : 2), t + 0.16, 0.56, 'sine', 0.055, out, 0.035);
      this.drum(t, 0.16, false, out);
    } else if (from === 'boss' || from === 'revenant') {
      // Release the combat tension into a soft fifth rather than cutting it.
      this.note(110, t, 1.2, 'sine', 0.055, this.musicVoice ?? out, 0.24);
      this.note(164.81, t + 0.08, 1.15, 'triangle', 0.035, this.musicVoice ?? out, 0.28);
    }
  }

  private scheduleBar(t: number, barLen: number): void {
    const out = this.musicGain!;
    const mode = this.musicMode;
    const progressions: Record<MusicMode, number[][]> = {
      // Open fifths and a rising answer: a deployment theme, not combat music.
      intro: [[146.83, 220, 293.66], [174.61, 261.63, 349.23], [196, 293.66, 392], [220, 329.63, 440]],
      // Dreamy minor city patrol.
      explore: [[220, 261.63, 329.63], [174.61, 220, 261.63], [130.81, 196, 261.63], [196, 246.94, 293.66]],
      // Tense D-minor combat movement with a dominant turnaround.
      boss: [[146.83, 174.61, 220], [116.54, 146.83, 174.61], [130.81, 164.81, 196], [138.59, 174.61, 207.65]],
      // TA-00 uses semitone tension and hollow tritones instead of heroic harmony.
      revenant: [[110, 155.56, 164.81], [103.83, 146.83, 155.56], [92.5, 130.81, 138.59], [110, 155.56, 164.81]],
    };
    const chords = progressions[mode];
    const chord = chords[this.barIndex % 4];
    const combat = mode === 'boss';
    const dark = mode === 'revenant';
    const intro = mode === 'intro';
    // Musical voices go through the tone/reverb bus; drums stay dry and
    // forward so the rhythm keeps its edge in a wash of reverb.
    const voice: AudioNode = this.musicVoice ?? out;
    const wide = this.barIndex % 2 === 0 ? (this.panL ?? voice) : (this.panR ?? voice);
    // Eight bars, not four: the second half re-voices the same progression an
    // octave apart and drops a beat, so the loop stops announcing itself every
    // four bars the way it did when the only cycle was the chord table.
    const phrase = Math.floor(this.barIndex / 4) % 2 === 1;
    // Sixteen-bar orchestration: the second eight bars thin the pads, lift
    // the melody and introduce counter-rhythm. Harmony stays recognisable,
    // but the ear no longer hears the loop seam every few seconds.
    const development = Math.floor(this.barIndex / 8) % 2 === 1;

    // The Revenant loses the warm upper octave and gains detuned saw voices;
    // bosses get brass-like saw reinforcement; intro stays broad and clean.
    for (const f of chord) {
      // pads swell over a third of the bar and ring past its end
      this.note(f, t, barLen * 1.6, dark ? 'sawtooth' : 'triangle',
        (dark ? 0.025 : 0.042) * (development ? 0.82 : 1), voice, barLen * 0.3);
      this.note(f, t, barLen * 1.6, dark ? 'sawtooth' : 'triangle',
        dark ? 0.018 : 0.03, wide, barLen * 0.34, dark ? 9 : 5);
      if (!dark) {
        this.note(f * 2.003, t, barLen * 1.35, 'sine',
          (intro ? 0.04 : 0.025) * (phrase ? 1.25 : 1), voice, barLen * 0.4);
      }
      if (combat) this.note(f * 0.997, t, barLen * 0.72, 'sawtooth', 0.025, voice, 0.02);
    }
    // Bass rhythm is the main intensity carrier. Kept dry — reverb on a low
    // sine is just mud.
    const root = chord[0] / 2;
    this.note(root, t, barLen * (dark ? 1.15 : 0.9), dark ? 'triangle' : 'sine',
      dark ? 0.14 : 0.11, out, 0.03);
    if (combat) {
      // the eighth bar of the phrase drops the third beat: a breath, and the
      // downbeat that follows it lands much harder for costing nothing
      const beats = phrase && this.barIndex % 4 === 3 ? [0, 0.25, 0.75] : [0, 0.25, 0.5, 0.75];
      for (const beat of beats) {
        this.note(root, t + barLen * beat, barLen * 0.18, 'sawtooth', 0.055, out, 0.012);
        this.drum(t + barLen * beat, beat === 0 ? 0.12 : 0.07, false, out);
      }
      this.drum(t + barLen * 0.5, 0.07, true, out);
      if (phrase) this.drum(t + barLen * 0.875, 0.05, true, out);
      if (development) {
        // Dry sixteenth hats add urgency in the developed phrase without
        // increasing the low-frequency density that competes with impacts.
        for (let i = 1; i < 8; i += 2) {
          this.drum(t + barLen * (i / 8), i === 7 ? 0.045 : 0.028, true, out);
        }
        this.note(root * 2, t + barLen * 0.625, barLen * 0.13, 'triangle', 0.036, out, 0.01);
      }
    } else if (dark) {
      this.drum(t, 0.11, false, out);
      this.drum(t + barLen * 0.75, 0.045, true, out);
      // Uneven double heartbeat and a sub-tritone make TA-00 feel unstable,
      // not merely slower than the ordinary boss music.
      if (this.barIndex % 2 === 1) {
        this.drum(t + barLen * 0.18, 0.065, false, out);
        this.note(root * Math.SQRT2, t + barLen * 0.46, barLen * 0.7, 'sine', 0.045, out, 0.12, -8);
      }
    } else {
      // a soft pulse on the downbeat so exploration has a floor to sit on
      this.drum(t, 0.05, false, out);
      if (!intro && development) {
        // Sparse city-light arpeggio; alternate channels so the patrol theme
        // opens up without becoming busy while the player is navigating.
        [0, 2, 1].forEach((degree, i) => this.note(
          chord[degree] * 2,
          t + barLen * (0.18 + i * 0.22),
          barLen * 0.18,
          'sine', 0.024,
          i % 2 ? (this.panL ?? voice) : (this.panR ?? voice),
          0.035,
        ));
      }
    }
    // Melodic motion: spacious intro, light exploration, frantic boss ostinato,
    // and an intentionally incomplete Revenant pulse that never resolves.
    // Melody: real motifs with rests in them. The old line was degree i % 3
    // across every step of every bar — no phrasing, no silence, and after two
    // loops the ear had nothing left to find.
    const MOTIFS: Record<MusicMode, (number | null)[][]> = {
      intro:    [[0, null, 1, 2], [2, 1, null, 0]],
      explore:  [[0, null, 2, 1, null], [2, 1, null, 0, null]],
      boss:     [[0, 2, 1, 2, 0, null, 1, 2], [0, 1, 2, null, 2, 1, 0, null]],
      revenant: [[0, null, 2], [2, null, 1]],
    };
    const motif = MOTIFS[mode][phrase ? 1 : 0];
    for (let i = 0; i < motif.length; i++) {
      const degree = motif[i];
      if (degree === null) continue; // the rest is the point
      const octave = combat ? (development ? 4 : 2)
        : intro && i === motif.length - 1 ? 4
        : phrase || development ? 4 : 2;
      const f = chord[degree] * octave;
      const accent = i === 0 ? 1.25 : 1;
      this.note(f, t + (i / motif.length) * barLen, dark ? 0.62 : combat ? 0.26 : 0.44,
        dark ? 'sine' : 'triangle',
        (combat ? 0.062 : dark ? 0.035 : 0.04) * accent,
        i % 2 === 0 ? (this.panR ?? voice) : (this.panL ?? voice),
        combat ? 0.015 : 0.06);
    }
  }

  beamOff(): void {
    if (!this.ctx || !this.beamNodes.length) return;
    const t = this.ctx.currentTime;
    this.beamGain!.gain.cancelScheduledValues(t);
    this.beamGain!.gain.setValueAtTime(this.beamGain!.gain.value, t);
    this.beamGain!.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    for (const n of this.beamNodes) n.stop(t + 0.18);
    this.beamNodes = [];
    this.beamGain = null;
  }
}

export const sfx = new Sfx();
