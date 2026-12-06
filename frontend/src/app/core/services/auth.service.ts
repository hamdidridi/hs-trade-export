import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiService } from './api.service';
import { tap } from 'rxjs';

const KEY = 'hstrade.admin.token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly platformId = inject(PLATFORM_ID);
  private tokenSignal = signal<string | null>(this.readToken());

  readonly token = computed(() => this.tokenSignal());
  readonly isAuthenticated = computed(() => !!this.tokenSignal());

  login(username: string, password: string) {
    return this.api.login(username, password).pipe(
      tap(r => {
        this.tokenSignal.set(r.token);
        if (isPlatformBrowser(this.platformId)) localStorage.setItem(KEY, r.token);
      })
    );
  }

  logout(): void {
    this.tokenSignal.set(null);
    if (isPlatformBrowser(this.platformId)) localStorage.removeItem(KEY);
  }

  private readToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem(KEY);
  }
}
