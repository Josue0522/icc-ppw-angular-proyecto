import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/home/home')
        .then(m => m.Home),
  },

  {
    path: 'team',
    loadComponent: () =>
      import('./features/team/pages/team/team')
        .then(m => m.Team),
  },

  {
    path: '**',
    redirectTo: '',
  },
];