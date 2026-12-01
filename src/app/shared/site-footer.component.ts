import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STUDIO } from '../data/studio';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, LogoComponent],
  template: `
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__lead">
          <app-logo class="footer__logo" />
          <p class="footer__big">Let's make something<br /><em>worth keeping.</em></p>
          <a routerLink="/contact" class="link-arrow">Start a conversation</a>
        </div>

        <div>
          <p class="eyebrow">Studio</p>
          <address>
            {{ studio.address[0] }}<br />{{ studio.address[1] }}
          </address>
        </div>

        <div>
          <p class="eyebrow">Contact</p>
          <a [href]="'mailto:' + studio.email">{{ studio.email }}</a><br />
          <a [href]="'tel:' + studio.phoneHref">{{ studio.phone }}</a>
        </div>

        <nav aria-label="Footer">
          <p class="eyebrow">Explore</p>
          <a routerLink="/projects">Projects</a>
          <a routerLink="/services">Services</a>
          <a routerLink="/studio">Studio</a>
          <a routerLink="/contact">Contact</a>
        </nav>
      </div>

      <div class="container footer__base">
        <span>© {{ year }} Porto + Braga Associates, Lda.</span>
        <span>Ordem dos Arquitectos — member practice</span>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--ink); color: var(--paper); padding-top: clamp(64px, 8vw, 110px); }
    .footer__grid {
      display: grid;
      gap: 40px;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      padding-bottom: 64px;
      font-size: 15px;
      line-height: 1.7;
      color: #c9c3b8;
      a { text-decoration: none; transition: color 0.2s; &:hover { color: var(--paper); } }
      .eyebrow { color: #8e887d; margin-bottom: 12px; }
    }
    nav { display: flex; flex-direction: column; }
    address { font-style: normal; }
    .footer__lead .link-arrow { color: var(--paper); }
    .footer__logo { color: var(--paper); margin-bottom: 40px; }
    .footer__big {
      font-family: var(--serif);
      font-size: clamp(34px, 3.8vw, 52px);
      line-height: 1.05;
      color: var(--paper);
      margin-bottom: 24px;
      em { color: var(--accent); }
    }
    .footer__base {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 24px;
      padding-block: 24px;
      border-top: 1px solid #3a3835;
      font-size: 13px;
      color: #8e887d;
    }
    @media (max-width: 900px) {
      .footer__grid { grid-template-columns: 1fr 1fr; }
      .footer__lead { grid-column: 1 / -1; }
    }
  `,
})
export class SiteFooterComponent {
  protected readonly studio = STUDIO;
  protected readonly year = new Date().getFullYear();
}
