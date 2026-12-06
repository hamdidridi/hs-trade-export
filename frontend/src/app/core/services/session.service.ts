import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const KEY = 'hstrade.sessionId';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly platformId = inject(PLATFORM_ID);
  private cached: string | null = null;

  getSessionId(): string {
    if (!isPlatformBrowser(this.platformId)) return '';
    if (this.cached) return this.cached;
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = this.generate();
      localStorage.setItem(KEY, id);
    }
    this.cached = id;
    return id;
  }

  private generate(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}
