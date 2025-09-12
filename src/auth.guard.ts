import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './app/services/auth.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  await authService.checkUser(); // refresh state

  let loggedIn: boolean;
  authService.isLoggedIn$.subscribe((state) => (loggedIn = state));

  if (loggedIn!) return true;

  window.location.href = '/login';
  return false;
};
