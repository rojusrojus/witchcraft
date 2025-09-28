import { HttpInterceptorFn } from '@angular/common/http';
import { fetchAuthSession } from 'aws-amplify/auth';


import { from, switchMap, catchError } from 'rxjs';

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
    return from(fetchAuthSession()).pipe(
        switchMap(session => {
            const token = session?.tokens?.accessToken?.toString();
            if (token) {
                req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
            }
            return next(req);
        }),
        catchError(() => next(req)) // No session / not logged in — pass request as-is
    );
};