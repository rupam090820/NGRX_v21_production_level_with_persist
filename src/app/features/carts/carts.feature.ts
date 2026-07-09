import { createFeature, createReducer, createSelector, on } from '@ngrx/store';

import { Cart } from '../../core/dummy-json.models';
import { cartActions } from './carts.actions';

export interface CartsState {
  cartList: Cart[];
  loading: boolean;
  error: string | null;
  highlightedUserId: number | null;
}

export const initialState: CartsState = {
  cartList: [],
  loading: false,
  error: null,
  highlightedUserId: null,
};

export const cartsFeature = createFeature({
  name: 'carts',
  // Immutable reducer handlers keep every cart state transition explicit.
  reducer: createReducer(
    initialState,
    on(cartActions.load, (state) => ({ ...state, loading: true, error: null })),
    on(cartActions.loadSuccess, (state, { carts }) => {
      // console.log('state:- ', state, 'cart is :', carts);
      return {
        ...state,
        cartList: carts,
        loading: false,
      };
    }),
    on(cartActions.loadFailure, (state, { error }) => ({
      ...state,
      error,
      loading: false,
    })),
    on(cartActions.highlightUser, (state, { userId }) => ({
      ...state,
      highlightedUserId: userId,
    })),
  ),
  // Derived selectors calculate values the UI needs without storing duplicate state.
  extraSelectors: ({ selectCartList, selectHighlightedUserId }) => ({
    selectCartCount: createSelector(selectCartList, (carts) => carts.length),
    selectCartTotal: createSelector(selectCartList, (carts) =>
      carts.reduce((total, cart) => total + cart.total, 0),
    ),
    selectHighlightedCart: createSelector(
      selectCartList,
      selectHighlightedUserId,
      (carts, highlightedUserId) =>
        carts.find((cart) => cart.userId === highlightedUserId) ?? null,
    ),
  }),
});
