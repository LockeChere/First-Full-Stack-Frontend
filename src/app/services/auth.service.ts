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
  public currentUser?: User;
  public isLoggedIn = signal(false);

  constructor(private http: HttpClient, private router: Router) {
    const userData = localStorage.getItem('currentUser');
    if (userData != null) {
      this.isLoggedIn.set(true);
      const parsedUser = userData ? JSON.parse(userData) : null;
      this.currentUser = parsedUser;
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

  checkRoleOnBackend() {
    const subscription= this.http
      .post<string>(this.apiUrl + '/user', {token: this.currentUser?.token})

    return subscription;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }

  get getToken() {
    return this.currentUser?.token
  }

  getRole(): string | null {
    const user = JSON.parse(this.storage.getItem('currentUser') || '{}');
    console.log("User uit storage:", user.email + " " + user.role);
    return user ? user.role : null;
  }


}
