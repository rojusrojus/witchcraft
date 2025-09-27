// src/app/core/store/auth.effects.ts
import { Injectable, inject } from '@angular/core';
import { Actions, ROOT_EFFECTS_INIT, createEffect, ofType } from '@ngrx/effects';
import { from, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { fetchAuthSession, getCurrentUser, fetchUserAttributes } from 'aws-amplify/auth';
import { loginSuccess, authError } from './store';


@Injectable({ providedIn: 'root' })
export class AuthEffects {
private actions$ = inject(Actions);


/**
* Runs once when Effects start up. If Cognito has a valid session,
* load the user + attributes and dispatch loginSuccess.
*/
hydrate$ = createEffect(() =>
this.actions$.pipe(
ofType(ROOT_EFFECTS_INIT),
switchMap(() =>
from(fetchAuthSession()).pipe(
// `fetchAuthSession` throws if no valid session; on success, continue
switchMap(() =>
from(Promise.all([getCurrentUser(), fetchUserAttributes()]))
),
map(([user, attributes]) => {
const flat: Record<string, string> = {};
for (const [name, value] of Object.entries(attributes)) flat[name] = value ?? '';
return loginSuccess({ username: user.username, attributes: flat });
}),
catchError((err) => {
// Not logged in or an error occurred — keep state as unauthenticated
return of(authError({ message: String(err?.message ?? err) }));
})
)
)
)
);
}