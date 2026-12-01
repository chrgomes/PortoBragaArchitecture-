import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../data/project.service';
import { ArchImageComponent } from '../../shared/arch-image.component';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, ArchImageComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  private readonly data = inject(ProjectService);
  private readonly title = inject(Title);

  /** Bound from the `:slug` route parameter via withComponentInputBinding(). */
  readonly slug = input.required<string>();

  protected readonly project = computed(() => this.data.bySlug(this.slug()));
  protected readonly nav = computed(() => this.data.neighbours(this.slug()));

  constructor() {
    effect(() => {
      const p = this.project();
      this.title.setTitle(`${p ? p.title : 'Project not found'} — Porto + Braga Associates`);
    });
  }
}
