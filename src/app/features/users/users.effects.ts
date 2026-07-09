import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';

import { DummyJsonService } from '../../core/dummy-json.service';
import { errorMessage } from '../../core/error-message';
import { userActions } from './users.actions';

// This effect is provided at route level, so it starts listening when /users is active.
export const loadUsers$ = createEffect(
  (actions$ = inject(Actions), dummyJsonService = inject(DummyJsonService)) =>
    actions$.pipe(
      ofType(userActions.load),
      switchMap(() =>
        dummyJsonService.getUsers().pipe(
          map(({ users }) => userActions.loadSuccess({ users })),
          catchError((error: unknown) => of(userActions.loadFailure({ error: errorMessage(error) }))),
        ),
      ),
    ),
  { functional: true },
);

// Side-effect-only logging must opt out of dispatching.
export const logUserFailures$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(userActions.loadFailure),
      tap(({ error }) => console.error('Users load failed:', error)),
    ),
  { functional: true, dispatch: false },
);
