import { ActionReducer } from '@ngrx/store';
import { localStorageSync } from 'ngrx-store-localstorage';

import { initialState as cartsInitialState } from '../features/carts/carts.feature';
import { initialState as productsInitialState } from '../features/products/products.feature';
import { initialState as usersInitialState } from '../features/users/users.feature';

// products/users: only the search/filter drafts are persisted; cached API data and
// loading/error flags are always re-fetched on mount, so syncing them would just be
// stale bytes. carts: the full slice is persisted, including the cached carts,
// loading/error, and the highlighted selection.
//
// All three features are registered via provideState *after* the store is created
// (products/carts eagerly in app.config.ts, users lazily on the /users route), so on
// rehydrate there is no reducer yet to fall back on its own initialState for any
// field missing from what's in storage (e.g. the very first load, or fields added to
// a feature after older data was already persisted). Without `deserialize`
// reconstructing the full shape here, the feature reducer would adopt the persisted
// object as-is (createReducer only applies its initialState when state is undefined)
// and selectors could crash on missing fields (e.g. `undefined.length`).
export function localStorageSyncReducer(
  reducer: ActionReducer<any>,
): ActionReducer<any> {
  return localStorageSync({
    keys: [
      {
        // Key must match productsFeature's `name` ('products'), i.e. state.products.
        // Persists/restores localStorage['products'] = { searchQuery }.
        products: {
          filter: ['searchQuery'],
          deserialize: (persisted) => ({
            ...productsInitialState,
            ...persisted,
          }),
        },
      },
      {
        // Key must match usersFeature's `name` ('users'), i.e. state.users.
        // Persists/restores localStorage['users'] = { emailQuery }.
        users: {
          filter: ['emailQuery'],
          deserialize: (persisted) => ({ ...usersInitialState, ...persisted }),
        },
      },
      {
        // Key must match cartsFeature's `name` ('carts'), i.e. state.carts.
        // No `filter`, so the whole CartsState is persisted/restored as-is.
        carts: {
          deserialize: (persisted) => ({ ...cartsInitialState, ...persisted }),
        },
      },
    ],
    // Pull the state above out of localStorage on app boot; defaults to false
    // (sync-out-only) if omitted.
    rehydrate: true,
  })(reducer);
}
