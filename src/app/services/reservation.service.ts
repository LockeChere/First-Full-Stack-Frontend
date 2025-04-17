import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Reservation } from '../models/reservation';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = environment.apiUrl;

  constructor(private httpClient: HttpClient) {}

  createReservation(reservation: Reservation): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}/reservation/create-reservation`, reservation);
  }

  loadMyReservations(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiUrl}/reservation/my-reservation`);
  }

  getActiveReservationByDockId(dockId: number) {
    return this.httpClient.get<Reservation[]>(`${this.apiUrl}/reservation/active/dock/${dockId}`);
  }

}
