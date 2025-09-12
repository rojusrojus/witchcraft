import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { SignupComponent } from './components/signup.component';
import { HomeComponent } from './components/home.component';
import { authGuard } from '../auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },   // public
  { path: 'signup', component: SignupComponent }, // public
  { path: 'home', component: HomeComponent, canActivate: [authGuard] }, // protected
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
