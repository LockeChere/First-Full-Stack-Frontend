import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {Reservation} from '../models/reservation';

@Injectable({
  providedIn: 'root'
})

export class AdminService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient, private router: Router) {
  }

  getAllReservationsSubscription() {
    return this.http.get<Reservation[]>(`${this.apiUrl}/reservation/all`);
  }

  deleteReservation(id: number) {
    return this.http.delete(`${this.apiUrl}/reservation/cancel/${id}`, {
      responseType: 'text'
    });
  }
}
