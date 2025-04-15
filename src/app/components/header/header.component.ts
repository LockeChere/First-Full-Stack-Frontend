import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LoginComponent} from '../login/login.component';
import { MatDialog } from '@angular/material/dialog';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {NgClass, NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    NgForOf,
    NgIf,
    TranslatePipe,
    NgClass
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  availableLanguages = ['nl', 'en', 'gb'];
  currentLanguage = 'nl';
  dropdown = false;

  constructor(private translate: TranslateService, private dialog: MatDialog) {
    const savedLang = localStorage.getItem('lang');
    this.currentLanguage = savedLang || 'nl';
    translate.use(this.currentLanguage);
  }
  private router = inject(Router)

  GoToLogIn() {
    this.router.navigate(['/login']);
  }

  toggleDropdown() {
    this.dropdown = !this.dropdown;
  }

  closeDropdown() {
    this.dropdown = false;
  }

  switchLanguage(lang: string) {
    this.currentLanguage = lang;
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
    this.dropdown = false;
  }
}
