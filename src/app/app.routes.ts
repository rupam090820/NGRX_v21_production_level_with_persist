import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';

import { loadUsers$, logUserFailures$ } from './features/users/users.effects';
import { usersFeature } from './features/users/users.feature';

export const routes: Routes = [
  {
    path: 'users',
    // Users is a lazy route feature: its state and effects are registered only on this route.
    providers: [provideState(usersFeature), provideEffects({ loadUsers$, logUserFailures$ })],
    loadComponent: () => import('./features/users/users.component').then((m) => m.UsersComponent),
  },
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home.component').then((m) => m.HomeComponent),
  },
];
