import { Injectable, Injector } from '@angular/core';
import { AuthService } from './auth.service';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
    private injector: Injector
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const onAuthRequired = route.data['onAuthRequired'];
    const user = this.authService.currentUser;  

    if (user && user.role === 'ROLE_ADMIN') {
      return true;  
    }

    if (onAuthRequired) {
      onAuthRequired(this.authService, this.injector);  
    }

    //Als iemand geen admin is, ga door naar het login scherm.. kan aangepast worden
    
    this.router.navigate(['/login']); 
    return false;
  }
}
