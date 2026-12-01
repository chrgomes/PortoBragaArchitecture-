import { Component, computed, inject, signal } from '@angular/core';
import { ProjectService } from '../../data/project.service';
import { CATEGORIES, ProjectCategory } from '../../data/projects';
import { ProjectCardComponent } from '../../shared/project-card.component';

type Filter = 'All' | ProjectCategory;

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent],
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Projects</p>
        <h1 class="display">Work across <em>Portugal</em></h1>
        <p class="lede">Houses, libraries, workplaces and hotels from the Douro Valley to the Atlantic coast — each designed for its site.</p>
      </div>
    </section>

    <section class="section section--projects">
      <div class="container">
        <div class="filters" role="group" aria-label="Filter projects by type">
          @for (f of filters; track f) {
            <button
              type="button"
              class="chip"
              [class.is-active]="active() === f"
              [attr.aria-pressed]="active() === f"
              (click)="active.set(f)"
            >
              {{ f }}
              <span class="chip__count">{{ count(f) }}</span>
            </button>
          }
        </div>

        <div class="grid-projects">
          @for (project of visible(); track project.slug) {
            <app-project-card [project]="project" />
          } @empty {
            <p class="empty">No projects in this category yet.</p>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .page-head {
      padding-block: clamp(48px, 7vw, 96px) 0;
      .display { margin-block: 16px 24px; }
    }
    .section--projects { padding-top: clamp(40px, 5vw, 64px); }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: clamp(36px, 5vw, 56px);
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border: 1px solid var(--line);
      border-radius: 999px;
      background: transparent;
      color: var(--ink);
      font: 500 14px/1 var(--sans);
      cursor: pointer;
      transition: background 0.2s, border-color 0.2s, color 0.2s;
      &:hover { border-color: var(--ink); }
      &.is-active { background: var(--ink); border-color: var(--ink); color: var(--paper); }
    }
    .chip__count { font-size: 12px; opacity: 0.6; }
    .empty { color: var(--ink-2); }
  `,
})
export class ProjectsComponent {
  private readonly data = inject(ProjectService);

  protected readonly filters: Filter[] = ['All', ...CATEGORIES];
  protected readonly active = signal<Filter>('All');

  protected readonly visible = computed(() => {
    const f = this.active();
    return f === 'All' ? this.data.all : this.data.all.filter((p) => p.category === f);
  });

  protected count(f: Filter): number {
    return f === 'All' ? this.data.all.length : this.data.all.filter((p) => p.category === f).length;
  }
}
