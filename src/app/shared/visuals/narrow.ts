import { DestroyRef, Signal, inject, signal } from '@angular/core';

/**
 * True on phone-width screens. Figures drawn for a wide box shrink their labels below
 * readable size there, so a few of them switch to a taller layout drawn for phones.
 * Call it from a component's field initialiser.
 */
export function narrowScreen(query = '(max-width: 600px)'): Signal<boolean> {
  if (typeof window === 'undefined' || !window.matchMedia) return signal(false).asReadonly();
  const media = window.matchMedia(query);
  const narrow = signal(media.matches);
  const update = () => narrow.set(media.matches);
  media.addEventListener('change', update);
  inject(DestroyRef).onDestroy(() => media.removeEventListener('change', update));
  return narrow.asReadonly();
}
