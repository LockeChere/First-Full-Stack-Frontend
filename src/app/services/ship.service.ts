import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ship } from '../models/ship.model';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ShipService {

  private apiUrl = environment.apiUrl;

  constructor(private httpClient: HttpClient, private authService: AuthService) { }

  addShip(ship: Ship): Observable<Ship> {
    return this.httpClient.post<Ship>(`${this.apiUrl}/ships/create`, ship);
  }

  loadMyShips(): Observable<any> {
    return this.httpClient.get<any>(`${this.apiUrl}/ships/my-ships`);
  }
}
