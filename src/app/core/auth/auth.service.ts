import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';

import { API } from '../api/api.constants';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
}

export interface AuthUser {
  id: string;
  username: string;
  email?: string;
  roles?: string[];
}

const TOKEN_KEY = 'motoCare_accessToken';
const REFRESH_KEY = 'motoCare_refreshToken';
const USER_KEY = 'motoCare_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly accessToken = signal<string | null>(this.getStoredToken());
  private readonly currentUser = signal<AuthUser | null>(this.getStoredUser());

  readonly isAuthenticated = computed(() => !!this.accessToken());
  readonly user = computed(() => this.currentUser());

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  login(credentials: LoginRequest): Observable<{ user: AuthUser } & AuthTokens> {
    return this.http
      .post<{ user: AuthUser } & AuthTokens>(API.auth.login, credentials)
      .pipe(
        tap((res) => {
          this.setTokens(res.accessToken, res.refreshToken);
          this.currentUser.set(res.user);
          this.persistUser(res.user);
        })
      );
  }

  refreshToken(): Observable<AuthTokens | null> {
    const refresh = this.getStoredRefreshToken();
    if (!refresh) return of(null);
    return this.http.post<AuthTokens>(API.auth.refresh, { refreshToken: refresh }).pipe(
      tap((res) => this.setTokens(res.accessToken, res.refreshToken)),
      catchError(() => {
        this.logout();
        return of(null);
      })
    );
  }

  logout(): void {
    this.http.post(API.auth.logout, {}).subscribe({ error: () => {} });
    this.clearAuth();
    this.router.navigate(['/login']);
  }

  getAccessToken(): string | null {
    return this.accessToken() ?? this.getStoredToken();
  }

  clearAuth(): void {
    this.accessToken.set(null);
    this.currentUser.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private setTokens(access: string, refresh?: string): void {
    this.accessToken.set(access);
    localStorage.setItem(TOKEN_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
  }

  private getStoredToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private getStoredRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_KEY);
  }

  private getStoredUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }

  private persistUser(user: AuthUser): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}
