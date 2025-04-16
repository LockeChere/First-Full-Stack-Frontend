// account.component.ts
import {Component, computed, OnInit} from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';
import {NgIf} from '@angular/common';
import {TranslatePipe} from '@ngx-translate/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  imports: [
    NgIf,
    TranslatePipe
  ],
  styleUrls: ['./account.component.scss']
})
export class AccountComponent implements OnInit {
  user?: User;
  protected isAdmin = computed(() => this.authService.isAdminSignal());

  constructor(private authService: AuthService,
              private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser;
  }

  activeTab: 'gegevens' | 'voertuigen' | 'reservaties' = 'gegevens';

  setActiveTab(tab: 'gegevens' | 'voertuigen' | 'reservaties') {
    this.activeTab = tab;
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  goToCreateShip(): void {
    this.router.navigate(['/create-ship']);
  }
}
