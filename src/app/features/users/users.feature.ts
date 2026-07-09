import { createFeature, createReducer, createSelector, on } from '@ngrx/store';

import { User } from '../../core/dummy-json.models';
import { userActions } from './users.actions';

export interface UsersState {
  userList: User[];
  loading: boolean;
  error: string | null;
  emailQuery: string;
}

export const initialState: UsersState = {
  userList: [],
  loading: false,
  error: null,
  emailQuery: '',
};

export const usersFeature = createFeature({
  name: 'users',
  // This reducer is registered by the /users route providers, not at app bootstrap.
  reducer: createReducer(
    initialState,
    on(userActions.load, (state) => ({ ...state, loading: true, error: null })),
    on(userActions.loadSuccess, (state, { users }) => ({
      ...state,
      userList: users,
      loading: false,
    })),
    on(userActions.loadFailure, (state, { error }) => ({
      ...state,
      error,
      loading: false,
    })),
    on(userActions.filter, (state, { emailQuery }) => ({
      ...state,
      emailQuery,
    })),
  ),
  // Route features can use extraSelectors the same way as root features.
  extraSelectors: ({ selectUserList, selectEmailQuery, selectError }) => ({
    selectFilteredUsers: createSelector(
      selectUserList,
      selectEmailQuery,
      (users, emailQuery) => {
        const normalizedQuery = emailQuery.trim().toLowerCase();

        if (!normalizedQuery) {
          return users;
        }

        return users.filter((user) =>
          user.email.toLowerCase().includes(normalizedQuery),
        );
      },
    ),
    selectAverageAge: createSelector(selectUserList, (users) => {
      if (users.length === 0) {
        return 0;
      }

      return Math.round(
        users.reduce((total, user) => total + user.age, 0) / users.length,
      );
    }),
    selectHasError: createSelector(selectError, (error) => error !== null),
  }),
});
