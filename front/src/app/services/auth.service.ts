import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';
import { User } from '../models/user';

export const API_URL = 'https://127.0.0.1:8000/api';
export const TOKEN_KEY = 'donkeycar_token';

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root'})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  readonly user = signal<User | null>(null);
  readonly isLoggedIn = computed(() => this.user() !== null);

  constructor() {
    if (localStorage.getItem(TOKEN_KEY)) {
      this.loadMe().subscribe({ error: () => this.clearSession() });
    }
  }

  register(data: RegisterData): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${API_URL}/register`, data);
  }

  login(email: string, password: string): Observable<User> {
    return this.http
    .post<{ token: string}>(`${API_URL}/login_check`, { email, password })
    .pipe(
      tap((response) => localStorage.setItem(TOKEN_KEY, response.token)),
      switchMap(() => this.loadMe()),
    );
  }

  loadMe(): Observable<User> {
    return this.http.get<User>(`${API_URL}/me`).pipe(tap((user) => this.user.set(user)));
  }

  logout(): void {
    this.clearSession();
    this.router.navigate(['/']);
  }

  private clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.user.set(null);
  }
}
