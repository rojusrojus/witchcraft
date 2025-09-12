import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { getCurrentUser, signOut } from 'aws-amplify/auth';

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

  async logout() {
    await signOut();
    this.loggedIn.next(false);
  }
}
