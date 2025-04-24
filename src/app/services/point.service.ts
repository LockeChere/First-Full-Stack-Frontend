// src/app/services/point.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TotalPoints {
  points: number;
}

@Injectable({
  providedIn: 'root'
})
export class PointService {
  // gebruik hier je volledige backend-URL
  private baseUrl = 'http://localhost:8080/api/user';

  constructor(private http: HttpClient) { }

  getTotal(): Observable<TotalPoints> {
    return this.http.get<TotalPoints>(`${this.baseUrl}/points/total`);
  }
}
