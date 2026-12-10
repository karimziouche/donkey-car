import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Car } from '../models/car';

@Injectable({ providedIn: 'root' })
export class CarService {
  private http = inject(HttpClient);
  private apiUrl = 'https://127.0.0.1:8000/api/cars';

  getCars(): Observable<Car[]> {
    return this.http
      .get<{ member: Car[] }>(this.apiUrl)
      .pipe(map((response) => response.member));
  }

  getCar(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`)
  }
 }
