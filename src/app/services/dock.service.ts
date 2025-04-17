import {DestroyRef, inject, Injectable, signal} from '@angular/core';
import {Dock} from '../models/dock.model';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class DockService {
  private docks = signal<Dock[]>([]);
  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  private apiUrl = environment.apiUrl;
  private dockUrl = `${this.apiUrl}/docks`;

  constructor() {
    const subscription = this.httpClient
      .get<Dock[]>(this.apiUrl + '/docks')
      .subscribe({
        next: (resData) => {
          this.docks.set(resData);
        }
      });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  getDockById(theDockId: number): Observable<Dock> {
    const dockUrl = `${this.dockUrl}/${theDockId}`;
    return this.httpClient.get<Dock>(dockUrl);
  }

  get getDocks() {
    return this.docks;
  }

  returnFilteredDocks(currentLevel: number) {
    return this.docks().filter(dock => dock.level === currentLevel);
  }
}
