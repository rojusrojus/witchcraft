import { AuthState } from './store';  // we’ll define AuthState in store.ts

export interface AppState {
  auth: AuthState;
}
