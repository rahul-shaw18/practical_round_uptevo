import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'user',
    title: 'User List',
    loadComponent: () => import('./user/user').then((m) => m.User),
  },
  {
    path: 'user/:userid',
    title: 'User Details',
    loadComponent: () => import('./user-details/user-details').then((m) => m.UserDetails),
  },

  {
    path: '**',
    redirectTo: '/user',
  },
];
