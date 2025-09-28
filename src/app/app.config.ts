// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';


import { routes } from './app.routes';
import { authReducer, authFeatureKey } from './core/store';
import { AuthEffects } from './core/effects';

import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authTokenInterceptor } from './core/http/auth-token.interceptor';
import { AuthSessionMonitor } from './core/auth.session';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ [authFeatureKey]: authReducer }),
    provideEffects([AuthEffects]),
    provideStoreDevtools({ maxAge: 25 }),
    provideHttpClient(withInterceptors([authTokenInterceptor])), // ⬅️ attach token
    AuthSessionMonitor, // ⬅️ instantiate the monitor at app start
  ]
};