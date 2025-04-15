import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {NgForOf, NgIf} from '@angular/common';
import {AuthService} from '../../services/auth.service';
import {ClassService} from '../../services/class.service';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    NgForOf,
    NgIf,
    TranslatePipe,
    MatIconModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  availableLanguages = ['nl', 'en', 'gb'];
  currentLanguage = 'nl';
  dropdown = false;
  private translate = inject(TranslateService);
  private router = inject(Router);
  private authService = inject(AuthService);
  private classService = inject(ClassService);
  protected isAdmin = false;

  protected isLoggedIn = this.authService.isLoggedIn;

   checkIsAdmin() {
    let userRole = "";
    this.authService.checkRoleOnBackend().subscribe({
      next: (resData) => {
        userRole = resData;
        this.isAdmin = userRole === "ROLE_ADMIN";
      }
    });
  }

  constructor() {
    const savedLang = localStorage.getItem('lang');
    this.currentLanguage = savedLang || 'nl';
    this.translate.use(this.currentLanguage);
    if (this.isLoggedIn()) {
      this.checkIsAdmin();
    }
  }


  GoToLogIn() {
    this.router.navigate(['/login']);
  }

  LogOut() {
    this.authService.logout();
  }

  toggleDropdown() {
    this.dropdown = !this.dropdown;
  }

  closeDropdown() {
    this.dropdown = false;
  }

  switchLanguage(lang: string) {
    if (lang === 'gb') {
      this.classService.SetClassOfApp("aurebesh")
    } else {
      this.classService.RemoveClassOfApp("aurebesh")
      this.currentLanguage = lang;
      this.translate.use(lang);
      localStorage.setItem('lang', lang);
      this.dropdown = false;
    }

  }
}
