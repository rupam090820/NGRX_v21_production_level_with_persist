# NgRx 21 Standalone Signals Demo

This project is a compact Angular + NgRx example built around the requested structure:

- standalone Angular components
- `createActionGroup` actions
- `createFeature` reducers and generated selectors
- `extraSelectors` for derived state
- functional `createEffect` effects
- `provideStore`, `provideState`, and `provideEffects`
- signal-based reads with `store.selectSignal()`
- DummyJSON API calls from `https://dummyjson.com`
- `ngrx-store-localstorage` for persisting feature state across page refreshes

## Version Matrix

| Tool / Package | Version |
| --- | --- |
| Node.js | `24.16.0` |
| npm from `packageManager` | `11.12.1` |
| npm binary in current shell | `11.13.0` |
| Angular CLI | `21.2.18` |
| Angular framework | `21.2.18` |
| TypeScript | `5.9.3` |
| RxJS | `7.8.2` |
| NgRx Store | `21.1.1` |
| NgRx Effects | `21.1.1` |
| NgRx Store Devtools | `21.1.1` |
| ngrx-store-localstorage | `20.1.0` |
| Vitest | `4.1.10` |

The requested dependency ranges live in `package.json`; exact installed versions are resolved in `package-lock.json`.

## Feature Structure

```text
src/app/
  app.config.ts                 Root providers and global NgRx registration
  app.routes.ts                 Route-level lazy NgRx registration
  core/
    dummy-json.models.ts        API response and entity interfaces
    dummy-json.service.ts       HttpClient wrapper for DummyJSON
    error-message.ts            Shared error normalization helper
    local-storage-sync.reducer.ts  ngrx-store-localstorage meta-reducer (see below)
  features/
    products/                   Root-registered NgRx feature
    carts/                      Root-registered NgRx feature
    users/                      Route-registered NgRx feature
```

Each feature's `*.feature.ts` defines a `<Feature>State` interface, an exported
`initialState`, and a `createFeature({ name, reducer, extraSelectors })` block. The
top-level state key (`name`) intentionally does **not** reuse the name of the
collection field inside the state, to avoid a `state.products.products`-style
double-name (see [State Shape](#state-shape) below).

## NgRx Registration

There is no root reducer map — every feature is registered independently via
`provideState`, and `provideStore` is only given `metaReducers` (see
[State Persistence](#state-persistence)):

```ts
provideStore(undefined, { metaReducers }),
provideState(productsFeature),
provideEffects({ loadProducts$, logProductFailures$ }),
provideState(cartsFeature),
provideEffects({ loadCarts$, logCartFailures$ }),
```

`users` is lazy and registered only when the `/users` route is visited:

```ts
providers: [provideState(usersFeature), provideEffects({ loadUsers$, logUserFailures$ })],
```

## State Shape

Each feature's collection field is named `<feature>List`, not the feature name itself,
so the full state path is never a repeated word (e.g. `state.products.productList`,
not `state.products.products`):

| Feature | State key (`createFeature` `name`) | Collection field | Other fields |
| --- | --- | --- | --- |
| `products` | `'products'` | `productList: Product[]` | `loading`, `error`, `searchQuery` |
| `carts` | `'carts'` | `cartList: Cart[]` | `loading`, `error`, `highlightedUserId` |
| `users` | `'users'` | `userList: User[]` | `loading`, `error`, `emailQuery` |

This isn't just style — `ngrx-store-localstorage` rehydrates by looking up
`state[key]` using the state key, so keeping it distinct from any field the
reducer/selectors read off that slice avoids ambiguity when reading the code.

## State Persistence

[`core/local-storage-sync.reducer.ts`](src/app/core/local-storage-sync.reducer.ts)
wraps the root reducer with [`ngrx-store-localstorage`](https://www.npmjs.com/package/ngrx-store-localstorage)'s
`localStorageSync`, registered as the sole entry in `app.config.ts`'s `metaReducers`
array. It intercepts every dispatched action to sync state out to `localStorage` and,
with `rehydrate: true`, to restore it back into the store on boot.

What's persisted, per feature, and why:

| Feature | localStorage key | Persisted fields | Reasoning |
| --- | --- | --- | --- |
| `products` | `products` | `searchQuery` only | `productList`/`loading`/`error` are re-fetched from the API on every mount, so persisting them would just be stale bytes. |
| `users` | `users` | `emailQuery` only | Same reasoning as `products`. |
| `carts` | `carts` | Everything (`cartList`, `loading`, `error`, `highlightedUserId`) | Persisted in full, including the highlighted cart selection. |

**Why `deserialize` is needed:** all three features are registered via `provideState`
*after* the store is created (there's no static root reducer map), so when rehydration
runs there's no feature reducer yet to fall back on its own `initialState` for any
field missing from what's in `localStorage` (e.g. a fresh install, or an old
persisted value from before a field was added). Each key in the `keys` config
supplies a `deserialize` function that spreads the feature's real `initialState`
underneath whatever was persisted, guaranteeing the object handed to the reducer
always has every field it expects:

```ts
products: {
  filter: ['searchQuery'],
  deserialize: (persisted) => ({ ...productsInitialState, ...persisted }),
},
```

Without this, the feature reducer would adopt the persisted (possibly partial)
object as-is — `createReducer` only falls back to its declared `initialState` when
the incoming state is `undefined`, not merely incomplete — and selectors reading a
missing field (e.g. `productList.length`) would throw.

## API Endpoints

The app uses these DummyJSON endpoints:

- Products: `https://dummyjson.com/products?limit=12`
- Carts: `https://dummyjson.com/carts?limit=8`
- Users: `https://dummyjson.com/users?limit=10`

## Run The App

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run start
```

Build:

```bash
npm run build
```

Test:

```bash
npm run test
```

## Routes

- `/` shows the root-registered `products` and `carts` features.
- `/users` shows the route-registered `users` feature.

## Key Files To Study

- `src/app/features/products/products.actions.ts`
- `src/app/features/products/products.feature.ts`
- `src/app/features/products/products.effects.ts`
- `src/app/features/products/products.component.ts`
- `src/app/app.config.ts`
- `src/app/app.routes.ts`
- `src/app/core/local-storage-sync.reducer.ts` — see [State Persistence](#state-persistence)
