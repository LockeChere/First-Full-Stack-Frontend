import {DestroyRef, inject, Injectable, signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap} from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';
import {Dock} from '../models/dock.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}`;
  storage: Storage = localStorage;
  private destroyRef = inject(DestroyRef);
  public currentUser = signal<User | null>(null);
  public isLoggedIn = signal(false);
  public isAdmin = signal(false);

  constructor(private http: HttpClient, private router: Router) {
    const userData = localStorage.getItem('currentUser');
    if (userData != null) {
      this.isLoggedIn.set(true);
      const parsedUser = userData ? JSON.parse(userData) : null;
      this.currentUser.set(parsedUser);
      console.log(this.currentUser());
    }
  }

  login(credentials: { email: string, password: string }): Observable<any> {
    return this.http.post<User>(`${this.apiUrl}/auth/login`, credentials);
  }

  register(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, user);
  }

  updateUser(user: User): Observable<any> {
    return this.http.put(`${this.apiUrl}/auth/account`, user);
  }

  saveUserToLocalStorage(user: User) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  checkRoleOnBackend(token?: string ) {
    let userRole = ""
    if (token == null) {
      token = this.currentUser()?.token;
    }

    const subscription= this.http
      .post<{ role: string }>(this.apiUrl + '/user/role', token).subscribe({
        next: (resData) => {
          userRole = resData.role;
          this.isAdmin.set(userRole === "ROLE_ADMIN");
        }
      });
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.isLoggedIn.set(false);
    this.isAdmin.set(false);
    this.router.navigate(['/login']);
  }

  get getToken() {
    return this.currentUser()?.token
  }

  get isAdminSignal() {
    return this.isAdmin;
  }

  get userSignal() {
    return this.currentUser;
  }


}
