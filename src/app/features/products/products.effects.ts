import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';

import { DummyJsonService } from '../../core/dummy-json.service';
import { errorMessage } from '../../core/error-message';
import { productActions } from './products.actions';

// Functional effects use inject() directly and dispatch success/failure actions from API results.
export const loadProducts$ = createEffect(
  (actions$ = inject(Actions), dummyJsonService = inject(DummyJsonService)) =>
    actions$.pipe(
      ofType(productActions.load),
      switchMap(() =>
        dummyJsonService.getProducts().pipe(
          map(({ products }) => productActions.loadSuccess({ products })),
          catchError((error: unknown) =>
            of(productActions.loadFailure({ error: errorMessage(error) })),
          ),
        ),
      ),
    ),
  { functional: true },
);

// dispatch: false is required because this effect only logs and should not re-dispatch the action.
export const logProductFailures$ = createEffect(
  (actions$ = inject(Actions)) =>
    actions$.pipe(
      ofType(productActions.loadFailure),
      tap(({ error }) => console.error('Products load failed:', error)),
    ),
  { functional: true, dispatch: false },
);
