import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { Product } from '../../core/dummy-json.models';

// One action group keeps the Products feature API namespaced and discoverable.
export const productActions = createActionGroup({
  source: 'Products',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ products: Product[] }>(),
    'Load Failure': props<{ error: string }>(),
    Search: props<{ searchQuery: string }>(),
  },
});
