import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  storage: Storage = localStorage;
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
    return this.http.post<User>(`${this.apiUrl}/login`, credentials);
  }

  register(user: User): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  updateUser(user: User): Observable<any> {
    return this.http.put(`${this.apiUrl}/account`, user);
  }

  saveUserToLocalStorage(user: User) {
    localStorage.setItem('currentUser', JSON.stringify(user));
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

  isAdmin(): boolean {
    const role = this.getRole();
    console.log('Role of user in the IsAdmin function:', role); 
    return role === 'ROLE_ADMIN';
  }

}
