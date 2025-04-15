import { Injectable, Injector } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate } from '@angular/router';
import { AuthService } from './auth.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private injector: Injector) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const onAuthRequired = route.data['onAuthRequired'];

    return this.authService.currentUser.pipe(
      map(user => {
        if (user && user.role === 'ROLE_ADMIN') {  
          return true; 
        }

        if (onAuthRequired) {
          onAuthRequired(this.authService, this.injector); 
        }
        return false;
      })
    );
  }
}