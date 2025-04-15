import {DestroyRef, inject, Injectable, signal} from '@angular/core';
import {Dock} from '../models/dock.model';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class DockService {
  private docks = signal<Dock[]>([]);
  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);
  private apiUrl = environment.apiUrl;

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

  get getDocks() {
    return this.docks;
  }
}
