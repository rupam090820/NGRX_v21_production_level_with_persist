import { createFeature, createReducer, createSelector, on } from '@ngrx/store';

import { Product } from '../../core/dummy-json.models';
import { productActions } from './products.actions';

export interface ProductsState {
  productList: Product[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
}

export const initialState: ProductsState = {
  productList: [],
  loading: false,
  error: null,
  searchQuery: '',
};

export const productsFeature = createFeature({
  name: 'products',
  // createFeature exposes the reducer plus generated selectors for every top-level state field.
  reducer: createReducer(
    initialState,
    on(productActions.load, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(productActions.loadSuccess, (state, { products }) => ({
      ...state,
      productList: products,
      loading: false,
    })),
    on(productActions.loadFailure, (state, { error }) => ({
      ...state,
      error,
      loading: false,
    })),
    on(productActions.search, (state, { searchQuery }) => ({
      ...state,
      searchQuery,
    })),
  ),
  // extraSelectors keeps derived Products state co-located with the reducer and base selectors.
  extraSelectors: ({
    selectProductList,
    selectSearchQuery,
    selectError,
    selectLoading,
  }) => ({
    selectFilteredProducts: createSelector(
      selectProductList,
      selectSearchQuery,
      (products, searchQuery) => {
        const normalizedQuery = searchQuery.trim().toLowerCase();

        if (!normalizedQuery) {
          return products;
        }

        return products.filter((product) =>
          `${product.title} ${product.category}`
            .toLowerCase()
            .includes(normalizedQuery),
        );
      },
    ),
    selectProductCount: createSelector(
      selectProductList,
      (products) => products.length,
    ),
    selectHasError: createSelector(selectError, (error) => error !== null),
    selectIsIdle: createSelector(
      selectLoading,
      selectError,
      (loading, error) => !loading && error === null,
    ),
  }),
});
