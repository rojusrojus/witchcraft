import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  signIn,
  signUp,
  confirmSignUp,
  resendSignUpCode,
  resetPassword,
  confirmResetPassword
} from 'aws-amplify/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],   // ✅ no CommonModule needed
  template: `
    <!-- Login -->
    <h2>Login</h2>
    <form (ngSubmit)="signInUser()">
      <input [(ngModel)]="username" name="username" placeholder="Email" />
      <input [(ngModel)]="password" name="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
    <button (click)="showForgotPasswordForm = true">Forgot Password?</button>

    <!-- Sign Up -->
    <h2>Sign Up</h2>
    <form (ngSubmit)="signUpUser()">
      <input [(ngModel)]="newUsername" name="newUsername" placeholder="Email" />
      <input [(ngModel)]="newPassword" name="newPassword" type="password" placeholder="Password" />
      <button type="submit">Sign Up</button>
    </form>

    <!-- Confirm Sign Up -->
    @if (awaitingConfirmation) {
      <div>
        <h3>Confirm Your Account</h3>
        <p>We sent a code to your email. Enter it below:</p>
        <input [(ngModel)]="confirmationCode" name="confirmationCode" placeholder="Confirmation Code" />
        <button (click)="confirmUser()">Confirm</button>
        <button (click)="resendCode()">Resend Code</button>
      </div>
    }

    <!-- Forgot Password -->
    @if (showForgotPasswordForm && !awaitingPasswordReset) {
      <div>
        <h3>Reset Password</h3>
        <input [(ngModel)]="forgotUsername" name="forgotUsername" placeholder="Email" />
        <button (click)="sendResetCode()">Send Reset Code</button>
      </div>
    }

    <!-- Enter Reset Code -->
    @if (awaitingPasswordReset) {
      <div>
        <h3>Enter Reset Code</h3>
        <input [(ngModel)]="resetCode" name="resetCode" placeholder="Reset Code" />
        <input [(ngModel)]="newResetPassword" name="newResetPassword" type="password" placeholder="New Password" />
        <button (click)="confirmNewPassword()">Confirm New Password</button>
      </div>
    }
  `
})
export class LoginComponent {
  // login
  username = '';
  password = '';

  // signup
  newUsername = '';
  newPassword = '';
  confirmationCode = '';
  awaitingConfirmation = false;

  // forgot/reset password
  showForgotPasswordForm = false;
  forgotUsername = '';
  awaitingPasswordReset = false;
  resetCode = '';
  newResetPassword = '';

  async signInUser() {
    try {
      const user = await signIn({ username: this.username, password: this.password });
      console.log('✅ Signed in', user);
      window.location.href = '/home';
    } catch (err) {
      console.error('❌ Sign in error', err);
      alert('Error signing in: ' + (err as any).message);
    }
  }

  async signUpUser() {
    try {
      await signUp({
        username: this.newUsername,
        password: this.newPassword,
        options: { userAttributes: { email: this.newUsername } }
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

  async sendResetCode() {
    try {
      await resetPassword({ username: this.forgotUsername });
      console.log('📨 Reset code sent');
      this.awaitingPasswordReset = true;
      alert('We sent a reset code to your email.');
    } catch (err) {
      console.error('❌ Error sending reset code', err);
      alert('Error sending reset code: ' + (err as any).message);
    }
  }

  async confirmNewPassword() {
    try {
      await confirmResetPassword({
        username: this.forgotUsername,
        confirmationCode: this.resetCode,
        newPassword: this.newResetPassword
      });
      console.log('✅ Password reset successful');
      this.awaitingPasswordReset = false;
      this.showForgotPasswordForm = false;
      alert('Password reset successful! Please log in with your new password.');
    } catch (err) {
      console.error('❌ Error resetting password', err);
      alert('Error resetting password: ' + (err as any).message);
    }
  }
}
