import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { signUp, confirmSignUp, resendSignUpCode } from 'aws-amplify/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Sign Up</h2>
    <form (ngSubmit)="signUpUser()">
      <label>Username</label>
      <input [(ngModel)]="newUsername" name="newUsername" placeholder="Enter username" required />

      <label>Email address</label>
      <input [(ngModel)]="newEmail" name="newEmail" placeholder="name@host.com" type="email" required />

      <label>Password</label>
      <input
        [(ngModel)]="newPassword"
        name="newPassword"
        placeholder="Enter password"
        [type]="showPassword ? 'text' : 'password'"
        required
      />

      <label>Confirm password</label>
      <input
        [(ngModel)]="confirmPassword"
        name="confirmPassword"
        placeholder="Reenter password"
        [type]="showPassword ? 'text' : 'password'"
        required
      />

      <div>
        <input type="checkbox" [(ngModel)]="showPassword" name="showPassword" />
        <label>Show password</label>
      </div>

      <button type="submit">Sign up</button>
    </form>

    <p>Already have an account? <a routerLink="/login">Sign in</a></p>

    @if (awaitingConfirmation) {
      <div>
        <h3>Confirm Your Account</h3>
        <p>We sent a code to your email. Enter it below:</p>
        <input [(ngModel)]="confirmationCode" name="confirmationCode" placeholder="Confirmation Code" />
        <button (click)="confirmUser()">Confirm</button>
        <button (click)="resendCode()">Resend Code</button>
      </div>
    }
  `
})
export class SignupComponent {
  newUsername = '';
  newEmail = '';
  newPassword = '';
  confirmPassword = '';
  showPassword = false;

  confirmationCode = '';
  awaitingConfirmation = false;

  async signUpUser() {
    if (this.newPassword !== this.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    try {
      await signUp({
        username: this.newUsername,
        password: this.newPassword,
        options: {
          userAttributes: { email: this.newEmail }
        }
      });
      console.log('✅ Sign up success, waiting for confirmation');
      this.awaitingConfirmation = true;
    } catch (err) {
      console.error('❌ Sign up error', err);
      alert('Error signing up: ' + (err as any).message);
    }
  }

  async confirmUser() {
    try {
      await confirmSignUp({
        username: this.newUsername,
        confirmationCode: this.confirmationCode
      });
      console.log('✅ Confirmation success, you can log in now');
      this.awaitingConfirmation = false;
      alert('Account confirmed! Please log in.');
    } catch (err) {
      console.error('❌ Confirmation error', err);
      alert('Error confirming account: ' + (err as any).message);
    }
  }

  async resendCode() {
    try {
      await resendSignUpCode({ username: this.newUsername });
      console.log('📨 Confirmation code resent');
      alert('A new confirmation code has been sent to your email.');
    } catch (err) {
      console.error('❌ Error resending code', err);
      alert('Error resending confirmation code: ' + (err as any).message);
    }
  }
}
