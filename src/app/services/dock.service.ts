import {DestroyRef, inject, Injectable, signal} from '@angular/core';
import {Dock} from '../models/dock.model';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {environment} from '../../environments/environment';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})

export class DockService {
  private docks = signal<Dock[]>([]);
  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  private apiUrl = environment.apiUrl;
  private dockUrl = `${this.apiUrl}/docks`;

  constructor(private authService: AuthService) {
    const subscription = this.httpClient
      .get<Dock[]>(this.apiUrl + '/docks')
      .subscribe({
        next: (resData) => {
          const updatedDocks = resData.map(dock => ({
            ...dock,
            isDangerous: false
          }));
          this.docks.set(updatedDocks);
        }
      });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
  releaseDock(id: number): Observable<string> {
    const token = this.authService.getToken!;

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.httpClient.delete<string>(`${this.apiUrl}/docks/release-dock?id=${id}`, { headers });
  }

  getAllDocks(): Observable<Dock[]> {
    return this.httpClient.get<Dock[]>(this.dockUrl);
  }

  getDockById(theDockId: number): Observable<Dock> {
    const dockUrl = `${this.dockUrl}/${theDockId}`;
    return this.httpClient.get<Dock>(dockUrl);
  }

  get getDocks() {
    return this.docks;
  }

  setDockToDangerous(dockId: number) {
    const updatedDocks = this.docks().map(dock =>
      dock.id === dockId ? { ...dock, dangerous: true } : dock
    );
    this.docks.set(updatedDocks);
  }

  returnFilteredDocks(currentLevel: number) {
    return this.docks().filter(dock => dock.level === currentLevel);
  }

  setDockToMaintenance(id: number): Observable<string> {
    return this.httpClient.put<string>(`${this.dockUrl}/on-maintenance?id=${id}`, {});
  }
}
