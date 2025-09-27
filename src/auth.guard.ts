// src/app/auth.guard.ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { first, map, switchMap, take } from 'rxjs/operators';
import { from, of, race, timer } from 'rxjs';
import { selectIsLoggedIn } from './app/core/selectors';
import { loginSuccess, authError } from './app/core/store';
import { fetchAuthSession } from 'aws-amplify/auth';

/**
 * Guard that avoids redirect flicker:
 * 1) If already logged in in the Store → allow immediately.
 * 2) Otherwise wait once for hydration (loginSuccess/authError) OR 1.5s timeout.
 * 3) After that, read Store again; if still not logged-in, fall back to Amplify session check.
 */
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const store = inject(Store);
  const actions$ = inject(Actions);

  // 1) Short-circuit if store already knows we're logged in
  return store.select(selectIsLoggedIn).pipe(
    take(1),
    switchMap((already) => {
      if (already) return of(true);

      // 2) Wait for first hydration result OR timeout (to avoid hanging if user lands after hydration)
      const hydration$ = actions$.pipe(ofType(loginSuccess, authError), first());
      const timeout$ = timer(1500); // 1.5s soft cap

      return race(hydration$, timeout$).pipe(
        // 3) Re-check store after hydration/timeout
        switchMap(() => store.select(selectIsLoggedIn).pipe(take(1))),
        switchMap((isIn) => {
          if (isIn) return of(true);
          // 4) Fallback to Cognito session (in case Store missed hydration for any reason)
          return from(fetchAuthSession()).pipe(
            map((session) => (session?.tokens ? true : router.createUrlTree(['/login']))),
            // Any error → treat as unauthenticated
            // eslint-disable-next-line rxjs/no-ignored-error
            // (Amplify throws when no session)
            // @ts-ignore: implicit any
            switchMap((result) => (result === true ? of(true) : of(result)))
          );
        }),
        map((result) => (result === true ? true : router.createUrlTree(['/login'])))
      );
    })
  );
};

/* Notes:
 - Make sure AuthEffects is registered at root: provideEffects([AuthEffects])
 - loginSuccess/authError are dispatched on ROOT_EFFECTS_INIT in AuthEffects
 - If you want a stricter UX, bump the timeout to 2500ms or remove the fallback.
*/

