import { Injectable } from '@angular/core';
import { PROJECTS, Project } from './projects';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  readonly all: readonly Project[] = PROJECTS;
  readonly featured: readonly Project[] = PROJECTS.filter((p) => p.featured);

  bySlug(slug: string): Project | undefined {
    return this.all.find((p) => p.slug === slug);
  }

  neighbours(slug: string): { prev: Project; next: Project } | undefined {
    const i = this.all.findIndex((p) => p.slug === slug);
    if (i === -1) return undefined;
    const n = this.all.length;
    return { prev: this.all[(i - 1 + n) % n], next: this.all[(i + 1) % n] };
  }
}
