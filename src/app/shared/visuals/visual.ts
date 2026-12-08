import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { VisualId } from '../../core/models/content.models';
import { ActivationsVisual, BiasVarianceVisual, GradientDescentVisual } from './math.visuals';
import { ConfusionMatrixVisual, TreeSplitsVisual } from './ml.visuals';
import { ConvolutionVisual, NeuralNetVisual, PerceptronVisual } from './dl.visuals';
import {
  AttentionVisual,
  EmbeddingsVisual,
  SamplingVisual,
  TokenizerVisual,
  TransformerVisual,
} from './llm.visuals';
import {
  BackpropVisual,
  KMeansVisual,
  ThresholdVisual,
  TrainingCurveVisual,
} from './animated.visuals';
import {
  ChunkingVisual,
  DriftVisual,
  LoraVisual,
  QuantisationVisual,
  RnnUnrollVisual,
} from './concept.visuals';
import {
  AdaptationCompareVisual,
  AgentLoopVisual,
  RagPipelineVisual,
  VectorSearchVisual,
} from './system.visuals';
import { DecompositionVisual, MdpLoopVisual, WalkForwardVisual } from './applied.visuals';
import {
  AutoencoderVisual,
  IsolationVisual,
  MatrixFactorisationVisual,
  ResidualVisual,
} from './repr.visuals';
import {
  MetricSensitivityVisual,
  RlhfPipelineVisual,
  SigmoidVisual,
} from './more.visuals';

/**
 * The figure registry.
 *
 * A `{ kind: 'visual', id }` content block names a figure; this component is
 * the one place that maps an id to a component, so adding a figure touches the
 * `VisualId` union and this switch and nothing else.
 */
@Component({
  selector: 'app-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    GradientDescentVisual,
    ActivationsVisual,
    BiasVarianceVisual,
    ConfusionMatrixVisual,
    TreeSplitsVisual,
    PerceptronVisual,
    NeuralNetVisual,
    ConvolutionVisual,
    TokenizerVisual,
    EmbeddingsVisual,
    AttentionVisual,
    TransformerVisual,
    SamplingVisual,
    RagPipelineVisual,
    VectorSearchVisual,
    AdaptationCompareVisual,
    AgentLoopVisual,
    BackpropVisual,
    TrainingCurveVisual,
    KMeansVisual,
    ThresholdVisual,
    RnnUnrollVisual,
    ChunkingVisual,
    LoraVisual,
    QuantisationVisual,
    DriftVisual,
    MdpLoopVisual,
    DecompositionVisual,
    WalkForwardVisual,
    AutoencoderVisual,
    MatrixFactorisationVisual,
    IsolationVisual,
    ResidualVisual,
    RlhfPipelineVisual,
    SigmoidVisual,
    MetricSensitivityVisual,
  ],
  template: `
    <figure>
      <div class="frame">
        @switch (id()) {
          @case ('gradient-descent') {
            <app-viz-gradient-descent />
          }
          @case ('activations') {
            <app-viz-activations />
          }
          @case ('bias-variance') {
            <app-viz-bias-variance />
          }
          @case ('confusion-matrix') {
            <app-viz-confusion-matrix />
          }
          @case ('tree-splits') {
            <app-viz-tree-splits />
          }
          @case ('perceptron') {
            <app-viz-perceptron />
          }
          @case ('neural-net') {
            <app-viz-neural-net />
          }
          @case ('convolution') {
            <app-viz-convolution />
          }
          @case ('tokenizer') {
            <app-viz-tokenizer />
          }
          @case ('embeddings') {
            <app-viz-embeddings />
          }
          @case ('attention') {
            <app-viz-attention />
          }
          @case ('transformer') {
            <app-viz-transformer />
          }
          @case ('sampling') {
            <app-viz-sampling />
          }
          @case ('rag-pipeline') {
            <app-viz-rag-pipeline />
          }
          @case ('vector-search') {
            <app-viz-vector-search />
          }
          @case ('adaptation-compare') {
            <app-viz-adaptation-compare />
          }
          @case ('agent-loop') {
            <app-viz-agent-loop />
          }
          @case ('backprop') {
            <app-viz-backprop />
          }
          @case ('training-curve') {
            <app-viz-training-curve />
          }
          @case ('kmeans') {
            <app-viz-kmeans />
          }
          @case ('threshold') {
            <app-viz-threshold />
          }
          @case ('rnn-unroll') {
            <app-viz-rnn-unroll />
          }
          @case ('chunking') {
            <app-viz-chunking />
          }
          @case ('lora') {
            <app-viz-lora />
          }
          @case ('quantisation') {
            <app-viz-quantisation />
          }
          @case ('drift') {
            <app-viz-drift />
          }
          @case ('mdp-loop') {
            <app-viz-mdp-loop />
          }
          @case ('decomposition') {
            <app-viz-decomposition />
          }
          @case ('walk-forward') {
            <app-viz-walk-forward />
          }
          @case ('autoencoder') {
            <app-viz-autoencoder />
          }
          @case ('matrix-factorisation') {
            <app-viz-matrix-factorisation />
          }
          @case ('isolation') {
            <app-viz-isolation />
          }
          @case ('residual') {
            <app-viz-residual />
          }
          @case ('rlhf-pipeline') {
            <app-viz-rlhf-pipeline />
          }
          @case ('sigmoid') {
            <app-viz-sigmoid />
          }
          @case ('metric-sensitivity') {
            <app-viz-metric-sensitivity />
          }
        }
      </div>

      @if (caption()) {
        <figcaption>{{ caption() }}</figcaption>
      }
    </figure>
  `,
  styles: `
    figure {
      margin: 0;
    }

    .frame {
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--surface);
      padding: var(--sp-5);
    }

    @media (max-width: 600px) {
      .frame {
        padding: var(--sp-3) var(--sp-2);
      }
    }

    figcaption {
      margin-top: var(--sp-2);
      font-size: var(--text-xs);
      color: var(--ink-3);
    }
  `,
})
export class Visual {
  readonly id = input.required<VisualId>();
  readonly caption = input<string>('');

  constructor() {
    // Figures are drawn in a fixed viewBox and scaled to fit, so on a phone their labels can
    // shrink to 5px. Whenever a figure is laid out or redrawn, grow any label that would show
    // under MIN_PX on screen, up to 1.8x its drawn size so the layout still holds.
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let queued = false;
    const fit = () => {
      queued = false;
      for (const svg of host.querySelectorAll('svg')) {
        const vb = svg.viewBox.baseVal;
        const width = svg.getBoundingClientRect().width;
        if (!vb || !vb.width || !width) continue;
        const scale = width / vb.width;
        const frame = svg.getBoundingClientRect();
        const ts = [...svg.querySelectorAll<SVGTextElement>('text')].filter((t) => t.textContent?.trim());
        // Measure every label at its drawn size first, to know which pairs already touch.
        ts.forEach((t) => (t.style.fontSize = ''));
        const base = ts.map((t) => parseFloat(getComputedStyle(t).fontSize));
        const box0 = ts.map(box);
        const size = base.map((b) => Math.min(b * 1.8, Math.max(b, MIN_PX / scale)));
        // Grow, then back off any label that now hits a label it was clear of, or leaves the figure.
        for (let round = 0; round < 6; round++) {
          ts.forEach((t, i) => (t.style.fontSize = size[i] > base[i] ? `${size[i].toFixed(2)}px` : ''));
          const now = ts.map(box);
          let moved = false;
          now.forEach((a, i) => {
            if (size[i] <= base[i]) return;
            const outside = (a.left < frame.left - 1 && box0[i].left >= frame.left - 1) || (a.right > frame.right + 1 && box0[i].right <= frame.right + 1);
            const hits = outside || now.some((b, j) => j !== i && touch(a, b) && !touch(box0[i], box0[j]));
            if (hits) {
              size[i] = round === 5 ? base[i] : base[i] + (size[i] - base[i]) * 0.55;
              moved = true;
            }
          });
          if (!moved) break;
        }
        ts.forEach((t, i) => (t.style.fontSize = size[i] > base[i] ? `${size[i].toFixed(2)}px` : ''));
      }
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(fit);
      }
    };
    afterNextRender(() => {
      const resize = new ResizeObserver(queue);
      resize.observe(host);
      const redraw = new MutationObserver(queue);
      redraw.observe(host, { childList: true, subtree: true });
      queue();
      this.stop = () => {
        resize.disconnect();
        redraw.disconnect();
      };
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  private stop = () => {};
}

const MIN_PX = 10;

function box(t: SVGTextElement): DOMRect {
  try {
    return t.getBoundingClientRect();
  } catch {
    return new DOMRect();
  }
}

function touch(a: DOMRect, b: DOMRect): boolean {
  return a.width > 0 && b.width > 0 && a.x < b.x + b.width - 0.5 && b.x < a.x + a.width - 0.5 && a.y < b.y + b.height - 1 && b.y < a.y + a.height - 1;
}
