import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { Cart } from '../../core/dummy-json.models';

// The Carts action group contains both API lifecycle actions and local UI state actions.
export const cartActions = createActionGroup({
  source: 'Carts',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ carts: Cart[] }>(),
    'Load Failure': props<{ error: string }>(),
    'Highlight User': props<{ userId: number }>(),
  },
});
