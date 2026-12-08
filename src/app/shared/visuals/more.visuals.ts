import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { StepPlayer } from './step-player';
import { narrowScreen } from './narrow';

/* ---- The RLHF pipeline ----------------------------------------------------- */

/** Three stages, and the leash that stops the third wandering off. */
@Component({
  selector: 'app-viz-rlhf-pipeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StepPlayer],
  template: `
    @if (narrow()) {
      <!-- Phone: the three stages stacked, with the penalty loop down the right-hand side. -->
      <svg viewBox="0 0 300 290" role="img" aria-label="The three stages of reinforcement learning from human feedback">
        <text x="4" y="14" font-size="11" font-weight="600" fill="var(--ink-2)">preferences are easy to compare, hard to write</text>
        @for (stage of stages; track stage.label; let i = $index) {
          <rect x="4" [attr.y]="28 + i * 70" width="250" height="52" rx="10"
            [attr.fill]="i <= step() ? 'var(--accent-soft)' : 'var(--surface-2)'"
            [attr.stroke]="i === step() ? 'var(--accent)' : 'var(--border-strong)'" stroke-width="1.5" />
          <text x="16" [attr.y]="48 + i * 70" font-size="12" font-weight="600" fill="var(--ink)">{{ stage.label }}</text>
          <text x="16" [attr.y]="66 + i * 70" font-size="10.5" fill="var(--ink-3)">{{ stage.input }} · {{ stage.output }}</text>
          @if (i < 2) {
            <path [attr.d]="'M129 ' + (80 + i * 70) + ' V' + (98 + i * 70)" stroke-width="1.6" fill="none"
              [attr.stroke]="i < step() ? 'var(--accent)' : 'var(--border)'" />
          }
        }
        @if (step() >= 2) {
          <path d="M254 194 H284 V54 H254" fill="none" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="4 3" />
          <text x="4" y="256" font-size="11" fill="var(--warn)">KL penalty: stay close to the supervised model</text>
          <text x="4" y="276" font-size="10" fill="var(--ink-3)">without it, the model learns to game the scorer</text>
        }
      </svg>
    } @else {
    <svg viewBox="0 0 420 200" role="img" aria-label="The three stages of reinforcement learning from human feedback">
      @for (stage of stages; track stage.label; let i = $index) {
        <rect [attr.x]="22 + i * 130" y="40" width="112" height="58" rx="10"
          [attr.fill]="i <= step() ? 'var(--accent-soft)' : 'var(--surface-2)'"
          [attr.stroke]="i === step() ? 'var(--accent)' : 'var(--border-strong)'" stroke-width="1.5" />
        <text [attr.x]="78 + i * 130" y="60" font-size="10" font-weight="600"
          fill="var(--ink)" text-anchor="middle">{{ stage.label }}</text>
        <text [attr.x]="78 + i * 130" y="76" font-size="8.5" fill="var(--ink-3)" text-anchor="middle">
          {{ stage.input }}
        </text>
        <text [attr.x]="78 + i * 130" y="89" font-size="8.5" fill="var(--ink-3)" text-anchor="middle">
          {{ stage.output }}
        </text>

        @if (i < 2) {
          <path [attr.d]="'M' + (134 + i * 130) + ' 69 H' + (152 + i * 130)"
            stroke-width="1.6" fill="none"
            [attr.stroke]="i < step() ? 'var(--accent)' : 'var(--border)'" />
        }
      }

      <text x="22" y="26" font-size="8" font-weight="600" fill="var(--ink-2)">
        preferences are easy to compare and hard to write
      </text>

      @if (step() >= 2) {
        <path d="M78 110 V132 H338 V104" fill="none" stroke="var(--warn)" stroke-width="1.6"
          stroke-dasharray="4 3" />
        <text x="208" y="148" font-size="8" fill="var(--warn)" text-anchor="middle">
          KL penalty: stay close to the supervised model
        </text>
        <text x="208" y="164" font-size="7" fill="var(--ink-3)" text-anchor="middle">
          without it the policy drifts into text that scores well and reads badly
        </text>
      }
    </svg>
    }

    <app-step-player
      [steps]="captions.length"
      [interval]="1900"
      [caption]="captions[step()]"
      (stepChange)="step.set($event)"
    />
  `,
  styles: `
    :host { display: block; }
    svg { width: 100%; height: auto; margin-bottom: var(--sp-3); }
    rect, path { transition: fill var(--dur) var(--ease), stroke var(--dur) var(--ease); }
  `,
})
export class RlhfPipelineVisual {
  protected readonly step = signal(0);
  protected readonly narrow = narrowScreen();

  protected readonly stages = [
    { label: 'Supervised', input: 'from examples', output: 'learns to answer' },
    { label: 'Reward model', input: 'from ranked pairs', output: 'scores any answer' },
    { label: 'Policy tuning', input: 'uses the scorer', output: 'aims for high scores' },
  ];

  protected readonly captions = [
    'First, people write example answers and the model learns from them. This teaches it what an answer should look like, not yet how good it should be.',
    'Next, people pick the better of two answers, many times over, and a reward model learns to predict their choice. People agree far more when comparing two answers than when scoring one out of ten.',
    'Finally the model is tuned to write answers that score highly. A penalty keeps it close to where it started, otherwise it finds odd text that tricks the reward model.',
  ];
}

/* ---- Logistic regression --------------------------------------------------- */

/** A linear score squashed into a probability, then cut by a threshold. */
@Component({
  selector: 'app-viz-sigmoid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StepPlayer],
  template: `
    <svg viewBox="0 0 420 200" role="img" aria-label="A linear score passed through a sigmoid and cut by a threshold">
      <line x1="40" y1="160" x2="390" y2="160" stroke="var(--border-strong)" stroke-width="1" />
      <line x1="215" y1="24" x2="215" y2="166" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 3" />
      <text x="215" y="178" font-size="7" fill="var(--ink-3)" text-anchor="middle">score = w·x + b = 0</text>

      @if (step() >= 1) {
        <line x1="40" y1="92" x2="390" y2="92" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 3" />
        <text x="34" y="95" font-size="7" fill="var(--ink-3)" text-anchor="end">0.5</text>
        <text x="34" y="34" font-size="7" fill="var(--ink-3)" text-anchor="end">1.0</text>
        <text x="34" y="163" font-size="7" fill="var(--ink-3)" text-anchor="end">0.0</text>
      }

      @if (step() === 0) {
        <polyline [attr.points]="line" fill="none" stroke="var(--ink-3)" stroke-width="1.6"
          stroke-dasharray="4 3" />
        @if (narrow()) {
          <text x="390" y="148" font-size="7" fill="var(--ink-3)" text-anchor="end">runs off the scale both ways</text>
        } @else {
          <text x="46" y="38" font-size="7" fill="var(--ink-3)">score runs off the scale in both directions</text>
        }
      } @else {
        <polyline [attr.points]="curve" fill="none" stroke="var(--accent)" stroke-width="2" />
      }

      @if (step() >= 2) {
        <line x1="40" [attr.y1]="thresholdY()" x2="390" [attr.y2]="thresholdY()"
          stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="5 3" />
        <text x="394" [attr.y]="thresholdY() - 4" font-size="7" fill="var(--warn)" text-anchor="end">
          threshold {{ threshold.toFixed(2) }}
        </text>
      }

      @for (p of points; track $index) {
        <circle [attr.cx]="p.x" [attr.cy]="pointY(p)" r="3.4"
          [attr.fill]="step() >= 2 ? (p.prob >= threshold ? 'var(--accent)' : 'var(--ink-3)') : 'var(--ink-3)'"
          opacity="0.85" />
      }

      <text x="40" y="18" font-size="8" fill="var(--ink-3)">
        {{ step() === 0 ? 'raw linear score' : 'probability of the positive class' }}
      </text>
    </svg>

    <app-step-player
      [steps]="captions.length"
      [interval]="1700"
      [caption]="captions[step()]"
      (stepChange)="step.set($event)"
    />
  `,
  styles: `
    @media (max-width: 600px) { svg text { font-size: 15px; } }
    :host { display: block; }
    svg { width: 100%; height: auto; margin-bottom: var(--sp-3); }
    circle { transition: cy var(--dur-slow) var(--ease-out), fill var(--dur) var(--ease); }
    line, polyline { transition: opacity var(--dur) var(--ease); }
  `,
})
export class SigmoidVisual {
  protected readonly step = signal(0);
  protected readonly threshold = 0.5;
  protected readonly narrow = narrowScreen();

  protected readonly captions = [
    'A linear model produces an unbounded score. It is not a probability. It can be 7, or −3.',
    'The sigmoid squashes any score into the range 0 to 1, so it can be read as a probability. The model is trained on that probability.',
    'You only get a class once you pick a threshold. 0.5 is a default, not a rule. Move it and precision and recall trade off against each other.',
  ];

  private sigmoid(z: number): number {
    return 1 / (1 + Math.exp(-z));
  }

  protected readonly curve = Array.from({ length: 80 }, (_, i) => {
    const x = 40 + (i / 79) * 350;
    const z = ((x - 215) / 350) * 14;
    const y = 160 - this.sigmoid(z) * 128;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  protected readonly points = Array.from({ length: 26 }, (_, i) => {
    const x = 52 + ((Math.sin(i * 9.17) + 1) / 2) * 326;
    const z = ((x - 215) / 350) * 14;
    return { x, z, prob: this.sigmoid(z) };
  });

  /**
   * Before the squash the points sit on the raw linear score, which runs well
   * outside the 0-1 band. That mismatch is the thing the sigmoid fixes, so the
   * figure has to show it rather than start with the answer.
   */
  protected pointY(p: { z: number; prob: number }): number {
    if (this.step() === 0) return 92 - p.z * 11;
    return 160 - p.prob * 128;
  }

  /** The unbounded score, clipped by the viewBox on purpose. */
  protected readonly line = Array.from({ length: 2 }, (_, i) => {
    const x = i === 0 ? 40 : 390;
    const z = ((x - 215) / 350) * 14;
    return `${x},${(92 - z * 11).toFixed(1)}`;
  }).join(' ');

  protected thresholdY(): number {
    return 160 - this.threshold * 128;
  }
}

/* ---- What RMSE punishes that MAE does not ---------------------------------- */

/** One point drifts away; RMSE climbs far faster than MAE. */
@Component({
  selector: 'app-viz-metric-sensitivity',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StepPlayer],
  template: `
    @if (narrow()) {
      <!-- Phone: the ten errors on top, the two scores as full-width bars underneath. -->
      <svg viewBox="0 0 300 268" role="img" aria-label="RMSE rising faster than MAE as one error grows">
        @for (e of errors(); track $index; let i = $index) {
          <rect [attr.x]="14 + i * 28" [attr.y]="130 - e * 5" width="19" [attr.height]="e * 5" rx="2"
            [attr.fill]="i === 9 ? 'var(--danger)' : 'var(--ink-3)'" [attr.opacity]="i === 9 ? 0.9 : 0.5" />
        }
        <line x1="8" y1="130" x2="292" y2="130" stroke="var(--border-strong)" />
        <text x="8" y="148" font-size="10.5" fill="var(--ink-3)">ten predictions, one drifting</text>
        <text x="8" y="182" font-size="11" fill="var(--ink-3)">MAE</text>
        <rect x="52" y="171" width="190" height="14" rx="3" fill="var(--surface-3)" />
        <rect x="52" y="171" [attr.width]="maeBar() * 190 / 110" height="14" rx="3" fill="var(--info)" />
        <text x="292" y="183" font-size="11.5" font-weight="700" fill="var(--info)" text-anchor="end" font-family="var(--font-mono)">{{ mae().toFixed(1) }}</text>
        <text x="8" y="214" font-size="11" fill="var(--ink-3)">RMSE</text>
        <rect x="52" y="203" width="190" height="14" rx="3" fill="var(--surface-3)" />
        <rect x="52" y="203" [attr.width]="rmseBar() * 190 / 110" height="14" rx="3" fill="var(--danger)" />
        <text x="292" y="215" font-size="11.5" font-weight="700" fill="var(--danger)" text-anchor="end" font-family="var(--font-mono)">{{ rmse().toFixed(1) }}</text>
        <text x="8" y="252" font-size="10.5" fill="var(--ink-3)">squaring makes one big miss dominate</text>
      </svg>
    } @else {
    <svg viewBox="0 0 420 200" role="img" aria-label="RMSE rising faster than MAE as one error grows">
      <line x1="40" y1="150" x2="250" y2="150" stroke="var(--border-strong)" />
      <text x="40" y="166" font-size="7" fill="var(--ink-3)">ten predictions, one drifting</text>

      @for (e of errors(); track $index; let i = $index) {
        <rect [attr.x]="46 + i * 20" [attr.y]="150 - e * 5" width="13" [attr.height]="e * 5" rx="2"
          [attr.fill]="i === 9 ? 'var(--danger)' : 'var(--ink-3)'"
          [attr.opacity]="i === 9 ? 0.9 : 0.5" />
      }

      <text x="286" y="40" font-size="8" fill="var(--ink-3)">MAE</text>
      <rect x="286" y="48" width="110" height="14" rx="3" fill="var(--surface-3)" />
      <rect x="286" y="48" [attr.width]="maeBar()" height="14" rx="3" fill="var(--info)" />
      <text x="396" y="76" font-size="9" font-weight="700" fill="var(--info)" text-anchor="end"
        font-family="var(--font-mono)">{{ mae().toFixed(1) }}</text>

      <text x="286" y="104" font-size="8" fill="var(--ink-3)">RMSE</text>
      <rect x="286" y="112" width="110" height="14" rx="3" fill="var(--surface-3)" />
      <rect x="286" y="112" [attr.width]="rmseBar()" height="14" rx="3" fill="var(--danger)" />
      <text x="396" y="140" font-size="9" font-weight="700" fill="var(--danger)" text-anchor="end"
        font-family="var(--font-mono)">{{ rmse().toFixed(1) }}</text>

      <text x="286" y="164" font-size="10" fill="var(--ink-3)">squaring makes one</text>
      <text x="286" y="179" font-size="10" fill="var(--ink-3)">big miss dominate</text>
    </svg>
    }

    <app-step-player
      [steps]="captions.length"
      [interval]="1500"
      [caption]="captions[step()]"
      (stepChange)="step.set($event)"
    />
  `,
  styles: `
    :host { display: block; }
    svg { width: 100%; height: auto; margin-bottom: var(--sp-3); }
    rect { transition: width var(--dur) var(--ease), height var(--dur) var(--ease); }
  `,
})
export class MetricSensitivityVisual {
  protected readonly step = signal(0);
  protected readonly narrow = narrowScreen();

  protected readonly captions = [
    'Ten predictions, all off by a little. MAE and RMSE agree.',
    'One prediction starts to drift. MAE moves a little.',
    'The point moves further away. RMSE rises much faster than MAE, because squaring makes a big error count far more.',
    'One bad miss now dominates RMSE, while MAE hardly changes. Which behaviour you want depends on your problem: are rare big misses worse than many small ones?',
  ];

  private readonly base = [2, 1, 3, 2, 1, 2, 3, 1, 2];

  protected readonly errors = computed(() => [...this.base, [2, 6, 12, 20][this.step()]]);

  protected readonly mae = computed(
    () => this.errors().reduce((s, e) => s + e, 0) / this.errors().length,
  );

  protected readonly rmse = computed(() =>
    Math.sqrt(this.errors().reduce((s, e) => s + e * e, 0) / this.errors().length),
  );

  protected maeBar(): number {
    return Math.min(110, (this.mae() / 12) * 110);
  }

  protected rmseBar(): number {
    return Math.min(110, (this.rmse() / 12) * 110);
  }
}