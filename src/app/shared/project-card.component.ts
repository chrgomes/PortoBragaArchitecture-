import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../data/projects';
import { ArchImageComponent } from './arch-image.component';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, ArchImageComponent],
  template: `
    <a class="card" [routerLink]="['/projects', project().slug]">
      <div class="card__media">
        <app-arch-image
          [src]="project().image"
          [alt]="project().title"
          [tone]="project().tone"
          [form]="project().form"
        />
      </div>
      <div class="card__meta">
        <span>{{ project().category }}</span>
        <span>{{ project().status === 'In progress' ? 'In progress' : project().year }}</span>
      </div>
      <h3 class="card__title">{{ project().title }}</h3>
      <p class="card__loc">{{ project().location }}</p>
    </a>
  `,
  styles: `
    .card { display: block; text-decoration: none; }
    .card__media {
      aspect-ratio: 4 / 3;
      overflow: hidden;
      app-arch-image { transition: transform 0.7s var(--ease); }
    }
    .card:hover .card__media app-arch-image { transform: scale(1.04); }
    .card__meta {
      display: flex;
      justify-content: space-between;
      margin-top: 18px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--line);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ink-2);
    }
    .card__title {
      margin-top: 14px;
      font-family: var(--serif);
      font-weight: 400;
      font-size: 30px;
      line-height: 1.1;
      transition: color 0.2s;
    }
    .card:hover .card__title { color: var(--accent); }
    .card__loc { margin-top: 4px; color: var(--ink-2); font-size: 15px; }
  `,
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
}
