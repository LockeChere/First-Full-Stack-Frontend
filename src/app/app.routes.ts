import { Routes } from '@angular/router';
import {AccessibilityComponent} from './components/accessibility/accessibility.component';
import {HangarComponent} from './components/hangar/hangar.component';

export const routes: Routes = [
  {
    path: '', component: HangarComponent
  },
  {
    path: 'accessiblity-test', component: AccessibilityComponent
  },
];
