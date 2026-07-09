import {
  isDevMode,
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { MetaReducer, provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { localStorageSyncReducer } from './core/local-storage-sync.reducer';
import { loadCarts$, logCartFailures$ } from './features/carts/carts.effects';
import { cartsFeature } from './features/carts/carts.feature';
import {
  loadProducts$,
  logProductFailures$,
} from './features/products/products.effects';
import { productsFeature } from './features/products/products.feature';

// Wires ngrx-store-localstorage into every dispatched action so feature state
// rehydrates from localStorage on boot and re-syncs on every change.
const metaReducers: MetaReducer<any>[] = [localStorageSyncReducer];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes),
    // The root store is created once for the whole standalone application.
    // No root reducer map is passed (first arg left undefined) since every feature
    // is registered independently via provideState below/in app.routes.ts.
    provideStore(undefined, { metaReducers }),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    // Products and carts are eager/global features, so their state and effects load at bootstrap.
    provideState(productsFeature),
    provideEffects({ loadProducts$, logProductFailures$ }),
    provideState(cartsFeature),
    provideEffects({ loadCarts$, logCartFailures$ }),
  ],
};
