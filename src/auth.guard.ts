import { CanActivateFn } from '@angular/router';
import { getCurrentUser } from 'aws-amplify/auth';

export const authGuard: CanActivateFn = async () => {
  try {
    await getCurrentUser();
    return true;
  } catch {
    window.location.href = '/login';
    return false;
  }
};
