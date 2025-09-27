import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState, authFeatureKey } from './store';

// Feature selector
export const selectAuth = createFeatureSelector<AuthState>(authFeatureKey);

// Primitive selectors
export const selectIsLoggedIn = createSelector(selectAuth, (s) => s.isLoggedIn);
export const selectUser      = createSelector(selectAuth, (s) => s.user);
export const selectAuthError = createSelector(selectAuth, (s) => s.error);

// Convenience selectors for common bits
export const selectUsername = createSelector(selectUser, (u) => u?.username ?? null);
export const selectAttributes = createSelector(selectUser, (u) => u?.attributes ?? null);
export const selectEmail = createSelector(selectAttributes, (a) => a?.['email'] ?? null);

// Example: turn whole attributes map into key/value list for ng @for
export const selectAttributeEntries = createSelector(
  selectAttributes,
  (a) => (a ? Object.entries(a) : [])
);
