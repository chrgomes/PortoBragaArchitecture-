import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROCESS, SERVICES } from '../../data/studio';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Services</p>
        <h1 class="display">Full service, <em>small team.</em></h1>
        <p class="lede">
          We handle every stage of a project in-house, so nothing gets lost between design and construction.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        @for (s of services; track s.title; let i = $index) {
          <article class="service">
            <span class="service__num">0{{ i + 1 }}</span>
            <div>
              <h2 class="h3">{{ s.title }}</h2>
              <p class="service__summary">{{ s.summary }}</p>
            </div>
            <ul>
              @for (item of s.includes; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </article>
        }
      </div>
    </section>

    <section class="section section--paper2">
      <div class="container">
        <p class="eyebrow">Process</p>
        <h2 class="h2 process-title">Four stages, <em>one team.</em></h2>
        <ol class="process">
          @for (p of process; track p.step) {
            <li>
              <span class="process__num">{{ p.step }}</span>
              <h3 class="h3">{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section cta">
      <div class="container cta__inner">
        <h2 class="h2">Have a site, a budget or just an idea?</h2>
        <a routerLink="/contact" class="btn">Book a first meeting</a>
      </div>
    </section>
  `,
  styles: `
    .page-head {
      padding-block: clamp(48px, 7vw, 96px) 0;
      .display { margin-block: 16px 24px; }
    }
    .service {
      display: grid;
      grid-template-columns: 80px 1.2fr 1fr;
      gap: 24px;
      padding-block: 36px;
      border-top: 1px solid var(--line);
      &:last-child { border-bottom: 1px solid var(--line); }
      ul { margin: 0; padding: 0; list-style: none; color: var(--ink-2); }
      li { padding-block: 4px; }
      li::before { content: '— '; color: var(--accent); }
    }
    .service__num { font-family: var(--serif); font-size: 22px; color: var(--accent); }
    .service__summary { margin-top: 10px; color: var(--ink-2); max-width: 40ch; }
    .process-title { margin-block: 12px 48px; }
    .process {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 32px;
      margin: 0;
      padding: 0;
      list-style: none;
      li { padding-top: 20px; border-top: 2px solid var(--ink); }
      p { margin-top: 8px; color: var(--ink-2); font-size: 16px; }
    }
    .process__num { display: block; font-size: 13px; font-weight: 600; color: var(--accent); margin-bottom: 12px; }
    .cta__inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      .h2 { max-width: 18ch; }
    }
    @media (max-width: 900px) {
      .service { grid-template-columns: 48px 1fr; }
      .service ul { grid-column: 2; }
      .process { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 560px) {
      .process { grid-template-columns: 1fr; }
    }
  `,
})
export class ServicesComponent {
  protected readonly services = SERVICES;
  protected readonly process = PROCESS;
}
