import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';

import { DummyJsonService } from '../../core/dummy-json.service';
import { errorMessage } from '../../core/error-message';
import { cartActions } from './carts.actions';

// The load effect reacts to Carts Load, calls DummyJSON, then emits a new action.
export const loadCarts$ = createEffect(
  (actions$ = inject(Actions), dummyJsonService = inject(DummyJsonService)) =>
    actions$.pipe(
      ofType(cartActions.load),
      switchMap(() =>
        dummyJsonService.getCarts().pipe(
          map(({ carts }) => {
            return cartActions.loadSuccess({ carts });
          }),
          catchError((error: unknown) =>
            of(cartActions.loadFailure({ error: errorMessage(error) })),
          ),
        ),
      ),
    ),
  { functional: true },
);

// Logging is side-effect only, so dispatch is disabled.
export const logCartFailures$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(cartActions.loadFailure),
      tap(({ error }) => console.error('Carts load failed:', error)),
    ),
  { functional: true, dispatch: false },
);
