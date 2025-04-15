import {CanMatchFn, RedirectCommand, Router, Routes} from '@angular/router';
import {AccessibilityComponent} from './components/accessibility/accessibility.component';
import {HangarComponent} from './components/hangar/hangar.component';
import {LoginComponent} from './components/login/login.component';
import {inject} from '@angular/core';
import {AuthService} from './services/auth.service';
// import {RegisterComponent} from './components/register/register.component';

const canAccesLogin: CanMatchFn =(route, segments) => {
  const router = inject(Router)
  const loginService = inject(AuthService);
  if (!loginService.isLoggedIn()){
    return true;
  }
  return new RedirectCommand(router.parseUrl(""));
}


export const routes: Routes = [
  {
    path: '', component: HangarComponent
  },
  {
    path: 'accessiblity-test', component: AccessibilityComponent
  },
  {
    path: 'login', canActivate: [canAccesLogin], component: LoginComponent
  },
  // {
  //   path: 'register', component: RegisterComponent
  // }
];
