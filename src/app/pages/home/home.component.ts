import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../data/project.service';
import { PROCESS, STUDIO } from '../../data/studio';
import { ArchImageComponent } from '../../shared/arch-image.component';
import { ProjectCardComponent } from '../../shared/project-card.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ArchImageComponent, ProjectCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly projects = inject(ProjectService);

  protected readonly featured = this.projects.featured;
  protected readonly hero = this.projects.featured[0];
  protected readonly process = PROCESS;
  protected readonly stats = [
    { value: `${new Date().getFullYear() - STUDIO.founded}`, label: 'Years in practice' },
    { value: '60+', label: 'Projects completed' },
    { value: '9', label: 'Design awards' },
    { value: '6', label: 'People in the studio' },
  ];
}
