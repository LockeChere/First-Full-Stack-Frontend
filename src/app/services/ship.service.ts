import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ship } from '../models/ship.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ShipService {

  private createUrl = 'http://localhost:8080/api/ships/create'

  constructor(private httpClient: HttpClient, private authService: AuthService) { }

  addShip(ship: Ship): Observable<Ship> {
    const token = this.authService.getToken;

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    
    return this.httpClient.post<Ship>(`${this.createUrl}`, ship, { headers });
  }
}
