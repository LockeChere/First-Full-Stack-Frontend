import { Routes } from '@angular/router';
import {AccessibilityComponent} from './components/accessibility/accessibility.component';
import {HangarComponent} from './components/hangar/hangar.component';
import {LoginComponent} from './components/login/login.component';
import {RegisterComponent} from './components/register/register.component';

export const routes: Routes = [
  {
    path: '', component: HangarComponent
  },
  {
    path: 'accessiblity-test', component: AccessibilityComponent
  },
  {
    path: 'login', component: LoginComponent
  },
  {
    path: 'register', component: RegisterComponent
  }
];
