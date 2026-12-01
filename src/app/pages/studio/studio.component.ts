import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STUDIO, TEAM } from '../../data/studio';

@Component({
  selector: 'app-studio',
  imports: [RouterLink],
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Studio</p>
        <h1 class="display">A small studio, <em>on purpose.</em></h1>
      </div>
    </section>

    <section class="section story">
      <div class="container story__grid">
        <p class="h3 story__lead">
          Porto + Braga Associates was founded in {{ studio.founded }} by Inês Porto and Rui Braga, two architects who met
          designing schools and decided to build a practice where every client works directly with a principal.
        </p>
        <div class="prose">
          <p>
            We work from a converted printworks on Rua de Miguel Bombarda, in the heart of Porto's arts quarter, with a model shop on the ground floor and
            the design studio above. It's where clients come to see sketches pinned up, handle material samples
            and talk through ideas in person.
          </p>
          <p>
            Our projects range from small cabins to public libraries, but the approach is always the same: listen
            closely, study the site, and design buildings that use daylight, honest materials and careful
            detailing to feel good for decades.
          </p>
        </div>
      </div>
    </section>

    <section class="section section--paper2">
      <div class="container">
        <p class="eyebrow">Values</p>
        <ul class="values">
          @for (v of values; track v.title) {
            <li>
              <h2 class="h3">{{ v.title }}</h2>
              <p>{{ v.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="eyebrow">People</p>
        <h2 class="h2 team-title">The <em>team</em></h2>
        <ul class="team">
          @for (m of team; track m.name) {
            <li>
              <div class="avatar" aria-hidden="true">{{ initials(m.name) }}</div>
              <h3 class="team__name">{{ m.name }}</h3>
              <p class="team__role">{{ m.role }}</p>
              <p class="team__bio">{{ m.bio }}</p>
            </li>
          }
        </ul>
        <p class="hiring">
          We're occasionally hiring architects and interior designers.
          <a routerLink="/contact" class="link-arrow">Get in touch</a>
        </p>
      </div>
    </section>
  `,
  styles: `
    .page-head {
      padding-block: clamp(48px, 7vw, 96px) 0;
      .display { margin-top: 16px; max-width: 12ch; }
    }
    .story__grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: clamp(32px, 6vw, 96px); }
    .story__lead { line-height: 1.3; }
    .values {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
      margin: 24px 0 0;
      padding: 0;
      list-style: none;
      li { padding-top: 20px; border-top: 1px solid var(--ink); }
      p { margin-top: 8px; color: var(--ink-2); }
    }
    .team-title { margin-block: 12px 48px; }
    .team {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 32px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .avatar {
      display: grid;
      place-items: center;
      aspect-ratio: 1;
      margin-bottom: 18px;
      background: var(--paper-2);
      font-family: var(--serif);
      font-size: 56px;
      color: var(--ink-2);
    }
    .team__name { font-family: var(--serif); font-weight: 400; font-size: 26px; line-height: 1.1; }
    .team__role { font-size: 13px; font-weight: 600; letter-spacing: 0.06em; color: var(--accent); margin-top: 4px; }
    .team__bio { margin-top: 10px; font-size: 15px; color: var(--ink-2); }
    .hiring {
      display: flex;
      flex-wrap: wrap;
      gap: 12px 20px;
      align-items: center;
      margin-top: 64px;
      color: var(--ink-2);
    }
    @media (max-width: 900px) {
      .story__grid, .values { grid-template-columns: 1fr; }
      .team { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 480px) {
      .team { grid-template-columns: 1fr; }
    }
  `,
})
export class StudioComponent {
  protected readonly studio = STUDIO;
  protected readonly team = TEAM;
  protected readonly values = [
    { title: 'Light first', text: 'We plan around the sun before anything else — it shapes how a building feels hour by hour.' },
    { title: 'Honest materials', text: 'Timber, brick, stone and steel used as themselves, chosen to weather well rather than wear out.' },
    { title: 'Built to last', text: 'Durable details, efficient envelopes and flexible plans that serve more than one generation.' },
  ];

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('');
  }
}
