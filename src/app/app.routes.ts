import { Routes } from '@angular/router';

const suffix = ' — Porto + Braga Associates';

export const routes: Routes = [
  {
    path: '',
    title: 'Porto + Braga Associates — Architecture & Interiors',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'projects',
    title: 'Projects' + suffix,
    loadComponent: () => import('./pages/projects/projects.component').then((m) => m.ProjectsComponent),
  },
  {
    path: 'projects/:slug',
    loadComponent: () =>
      import('./pages/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
  },
  {
    path: 'services',
    title: 'Services' + suffix,
    loadComponent: () => import('./pages/services/services.component').then((m) => m.ServicesComponent),
  },
  {
    path: 'studio',
    title: 'Studio' + suffix,
    loadComponent: () => import('./pages/studio/studio.component').then((m) => m.StudioComponent),
  },
  {
    path: 'contact',
    title: 'Contact' + suffix,
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
  },
  { path: '**', redirectTo: '' },
];
