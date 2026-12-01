import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, LogoComponent],
  template: `
    <header class="header" [class.is-open]="open()">
      <div class="container header__bar">
        <a routerLink="/" class="brand" aria-label="Porto + Braga Associates, home">
          <app-logo />
        </a>

        <button
          class="menu-btn"
          type="button"
          (click)="open.set(!open())"
          [attr.aria-expanded]="open()"
          aria-controls="site-nav"
        >
          {{ open() ? 'Close' : 'Menu' }}
        </button>

        <nav class="nav" id="site-nav" aria-label="Main">
          @for (link of links; track link.path) {
            <a [routerLink]="link.path" routerLinkActive="is-active">{{ link.label }}</a>
          }
          <a routerLink="/contact" class="btn btn--small nav__cta">Start a project</a>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: color-mix(in srgb, var(--paper) 88%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--line);
    }
    .header__bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      height: 72px;
    }
    .brand { display: inline-flex; color: var(--ink); text-decoration: none; }
    .nav {
      display: flex;
      align-items: center;
      gap: 32px;
      font-size: 15px;
      a:not(.btn) {
        text-decoration: none;
        color: var(--ink-2);
        padding-block: 6px;
        border-bottom: 1px solid transparent;
        transition: color 0.2s, border-color 0.2s;
        &:hover, &.is-active { color: var(--ink); border-color: var(--ink); }
      }
    }
    .menu-btn {
      display: none;
      background: none;
      border: 1px solid var(--ink);
      border-radius: var(--radius);
      padding: 9px 16px;
      font: 500 14px/1 var(--sans);
      color: var(--ink);
      cursor: pointer;
    }
    @media (max-width: 820px) {
      .menu-btn { display: inline-block; }
      .nav {
        position: fixed;
        inset: 72px 0 auto 0;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        padding: 16px var(--gutter) 32px;
        background: var(--paper);
        border-bottom: 1px solid var(--line);
        transform: translateY(-8px);
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.25s var(--ease), transform 0.25s var(--ease), visibility 0.25s;
        a:not(.btn) {
          font-family: var(--serif);
          font-size: 34px;
          color: var(--ink);
          padding-block: 4px;
        }
      }
      .nav__cta { margin-top: 20px; }
      .is-open .nav { opacity: 1; transform: none; visibility: visible; }
    }
  `,
})
export class SiteHeaderComponent {
  protected readonly open = signal(false);
  protected readonly links = [
    { path: '/projects', label: 'Projects' },
    { path: '/services', label: 'Services' },
    { path: '/studio', label: 'Studio' },
  ];

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }
}
