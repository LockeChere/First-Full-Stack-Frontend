import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {LoginComponent} from '../login/login.component';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private router = inject(Router)

  GoToLogIn() {
    this.router.navigate(['/login']);
  }
}
