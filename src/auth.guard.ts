// auth.guard.ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { fetchAuthSession } from 'aws-amplify/auth';

export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);

  try {
    const session = await fetchAuthSession();

    if (session.tokens) {
      return true; // ✅ user logged in
    }

    router.navigate(['/login']);
    return false;
  } catch {
    router.navigate(['/login']);
    return false;
  }
};
