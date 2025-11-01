import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  signIn,
  signOut,
  getCurrentUser,
  fetchAuthSession
} from 'aws-amplify/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor() {
    this.checkUser();
  }

  async checkUser() {
    try {
      await getCurrentUser();
      this.loggedIn.next(true);
    } catch {
      this.loggedIn.next(false);
    }
  }

  async login(username: string, password: string) {
    const result = await signIn({ username, password });
    if (result.isSignedIn) this.loggedIn.next(true);
    return result;
  }

  async logout() {
    await signOut();
    this.loggedIn.next(false);
  }

  async getAccessToken(): Promise<string | null> {
    try {
      const session = await fetchAuthSession();
      return session.tokens?.accessToken?.toString() || null;
    } catch {
      return null;
    }
  }
}
