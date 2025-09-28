import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { logout } from './store';
import { Hub } from 'aws-amplify/utils';


@Injectable({ providedIn: 'root' })
export class AuthSessionMonitor {
    private store = inject(Store);
    private router = inject(Router);


    constructor() {
        // Amplify v6 Hub events on the 'auth' channel commonly include:
        // 'signedIn', 'signedOut', 'tokenRefresh', 'tokenRefresh_failure', 'autoSignIn'
        Hub.listen('auth', ({ payload }) => {
            const event = payload?.event as string | undefined;
            if (event === 'signedOut' || event === 'tokenRefresh_failure') {
                this.store.dispatch(logout());
                // Optional UX: route to login when session is no longer valid
                this.router.navigate(['/login']);
            }
        });
    }
}