import { Component, input } from '@angular/core';

/** Porto + Braga Associates logo: three offset squares with a solid inner square, plus wordmark. */
@Component({
  selector: 'app-logo',
  template: `
    <svg class="mark" viewBox="0 0 124 122" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="3">
        <rect x="20.5" y="1.5" width="102" height="102" />
        <rect x="10.5" y="10.5" width="102" height="102" />
        <rect x="1.5" y="19.5" width="102" height="102" />
      </g>
      <rect x="34" y="66" width="22" height="22" fill="currentColor" />
    </svg>
    @if (wordmark()) {
      <span class="word">
        <span>Porto+Braga</span>
        <span>Associates</span>
      </span>
    }
  `,
  styles: `
    :host { display: inline-flex; align-items: center; gap: 14px; color: currentColor; }
    .mark { width: 36px; height: 36px; flex: none; }
    .word {
      display: flex;
      flex-direction: column;
      font-family: var(--sans);
      font-weight: 600;
      font-size: 13px;
      line-height: 1.3;
      letter-spacing: 0.22em;
      text-transform: uppercase;
    }
  `,
})
export class LogoComponent {
  readonly wordmark = input(true);
}
