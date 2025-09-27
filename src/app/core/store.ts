// src/app/core/store/auth.reducer.ts
import { createReducer, on, createAction, props } from '@ngrx/store';


// 🔑 Single source of truth for the slice key
export const authFeatureKey = 'auth';


// Actions
export const loginSuccess = createAction(
'[Auth] Login Success',
props<{ username: string; attributes: Record<string, string> }>()
);
export const logout = createAction('[Auth] Logout');
export const authError = createAction('[Auth] Error', props<{ message: string }>());


// State
export interface AuthState {
isLoggedIn: boolean;
user?: { username: string; attributes: Record<string, string> };
error?: string;
}


export const initialAuthState: AuthState = {
isLoggedIn: false,
user: undefined,
error: undefined,
};


// Reducer
export const authReducer = createReducer(
initialAuthState,
on(loginSuccess, (state, { username, attributes }) => ({
...state,
isLoggedIn: true,
user: { username, attributes },
error: undefined,
})),
on(logout, () => initialAuthState),
on(authError, (state, { message }) => ({ ...state, error: message }))
);
