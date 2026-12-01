import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  input,
} from '@angular/core';
import { FLOWS } from '../../data/flows';
import { Flow } from './flow-engine';

const SKINS = ['blueprint', 'nebula', 'radar', 'dots', 'circuit', 'paper'];

/**
 * A moving walkthrough from data/flows.ts. The player is plain DOM code, so
 * the component only mounts it once the view exists in the browser.
 */
@Component({
  selector: 'app-flow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: { class: 'flow-host' },
})
export class FlowPlayer {
  readonly id = input.required<string>();
  private readonly host = inject(ElementRef<HTMLElement>);

  constructor() {
    afterNextRender(() => {
      const def = FLOWS[this.id()];
      if (!def) return;
      const skin = SKINS[[...this.id()].reduce((n, c) => n + c.charCodeAt(0), 0) % SKINS.length];
      this.host.nativeElement.replaceChildren(Flow.mount(Flow.parse(def), { skin }));
    });
  }
}
