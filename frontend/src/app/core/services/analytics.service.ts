import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

import { environment } from '@env/environment';
import { SessionService } from './session.service';
import { ClickEventPayload } from '../models/click-event.model';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly http = inject(HttpClient);
  private readonly session = inject(SessionService);
  private readonly translate = inject(TranslateService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  track(elementId: string, elementLabel?: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const payload: ClickEventPayload = {
      elementId,
      elementLabel,
      page: this.router.url || '/',
      sessionId: this.session.getSessionId(),
      locale: this.translate.currentLang || environment.defaultLocale,
      referrer: document.referrer || undefined
    };

    if ('sendBeacon' in navigator) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      const ok = navigator.sendBeacon(`${environment.apiUrl}/analytics/click`, blob);
      if (ok) return;
    }
    this.http.post(`${environment.apiUrl}/analytics/click`, payload)
      .subscribe({ error: () => { /* silently swallow */ } });
  }
}
