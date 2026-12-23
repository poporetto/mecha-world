// Holds the frame rate by trading resolution for it.
//
// Nearly the whole cost of a frame here is pixels, so drawing fewer of them is
// the one lever that works on any machine: the same scene at the same quality,
// slightly softer, instead of the same scene at half speed. The HUD is DOM and
// stays sharp throughout.
//
// Pure logic, no three.js: feed it frame times, apply `scale` when it says so.

/** Fractions of full resolution, best first. */
const LEVELS = [1, 0.85, 0.7, 0.58];
const WINDOW = 50;        // frames judged at a time
const SETTLE = 15;        // frames ignored after a change, while buffers rebuild
const SLOW_MS = 21;       // under ~48 fps: step down
const FAST_MS = 17.6;     // holding 60: worth trying a step back up
const GOOD_WINDOWS = 10;  // ...but only after ~8 s of it
/** A step down must buy at least this much, or pixels are not the problem. */
const WORTHWHILE = 0.94;
/**
 * Windows to wait before testing that again. Short at first, because the scene
 * moves while it is being measured: running into a denser street during the
 * trial looks just like a step that did nothing. Failing again and again is
 * the real thing, and is left alone for longer each time.
 */
const FIRST_HOLD = 5, LONGEST_HOLD = 80;

export class Pace {
  private level = 0;
  private times: number[] = [];
  private skip = SETTLE;
  private good = 0;
  private needGood = GOOD_WINDOWS;
  /** Frame time before the step now on trial, and which way that step went. */
  private trial: { before: number; dir: 1 | -1 } | null = null;
  /** Windows to wait after a step down that seemed not to help. */
  private hold = 0;
  private nextHold = FIRST_HOLD;

  get scale(): number {
    return LEVELS[this.level];
  }

  /** Every step has been taken and it is still slow. */
  get exhausted(): boolean {
    return this.level === LEVELS.length - 1 && !this.trial && this.lastSlow;
  }
  private lastSlow = false;

  /** Start again from full resolution, after the player changes quality. */
  reset(): void {
    this.level = 0;
    this.times.length = 0;
    this.skip = SETTLE;
    this.good = 0;
    this.needGood = GOOD_WINDOWS;
    this.trial = null;
    this.hold = 0;
    this.nextHold = FIRST_HOLD;
    this.lastSlow = false;
  }

  /** One frame took `ms`. True when `scale` has changed. */
  frame(ms: number): boolean {
    if (ms > 250) return false; // a hidden tab or a stall, not a frame rate
    if (this.skip > 0) { this.skip--; return false; }
    this.times.push(ms);
    if (this.times.length < WINDOW) return false;

    // mean without the worst tenth, so one hitch cannot cost resolution
    this.times.sort((a, b) => a - b);
    const keep = this.times.slice(0, Math.floor(WINDOW * 0.9));
    const mean = keep.reduce((a, b) => a + b, 0) / keep.length;
    this.times.length = 0;
    return this.judge(mean);
  }

  private judge(mean: number): boolean {
    const slow = mean > SLOW_MS;
    this.lastSlow = slow;
    const trial = this.trial;
    this.trial = null;

    if (trial?.dir === 1 && mean > trial.before * WORTHWHILE) {
      // Fewer pixels, same speed: something else is the limit (a browser
      // capped to 30 in battery saver, a busy processor). Give the sharpness
      // back and leave it alone for a while.
      this.hold = this.nextHold;
      this.nextHold = Math.min(this.nextHold * 4, LONGEST_HOLD);
      return this.step(-1);
    }
    if (trial?.dir === 1) this.nextHold = FIRST_HOLD;
    if (trial?.dir === -1 && slow) {
      // the step up did not hold: take it back and be slower to try again
      this.needGood = Math.min(this.needGood * 3, 300);
      return this.step(1);
    }
    if (this.hold > 0) { this.hold--; return false; }

    if (slow) {
      this.good = 0;
      if (this.level === LEVELS.length - 1) return false;
      this.trial = { before: mean, dir: 1 };
      return this.step(1);
    }
    this.good = mean < FAST_MS ? this.good + 1 : 0;
    if (this.level > 0 && this.good >= this.needGood) {
      this.trial = { before: mean, dir: -1 };
      return this.step(-1);
    }
    return false;
  }

  private step(by: 1 | -1): boolean {
    this.level = Math.max(0, Math.min(LEVELS.length - 1, this.level + by));
    this.good = 0;
    this.skip = SETTLE;
    return true;
  }
}
