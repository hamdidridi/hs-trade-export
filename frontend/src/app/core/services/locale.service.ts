import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { environment } from '@env/environment';

const KEY = 'hstrade.locale';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly translate = inject(TranslateService);
  private readonly doc = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  init(): void {
    this.translate.addLangs([...environment.supportedLocales]);
    const initial = this.readStored() ?? this.detect() ?? environment.defaultLocale;
    this.use(initial);
  }

  use(lang: string): void {
    const safe = (environment.supportedLocales as readonly string[]).includes(lang) ? lang : environment.defaultLocale;
    this.translate.use(safe);
    this.applyLanguageMetadata(safe);
    if (isPlatformBrowser(this.platformId)) localStorage.setItem(KEY, safe);
  }

  current(): string { return this.translate.currentLang || environment.defaultLocale; }

  private applyLanguageMetadata(lang: string): void {
    this.doc.documentElement.setAttribute('dir', 'ltr');
    this.doc.documentElement.setAttribute('lang', lang);
  }

  private readStored(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    return localStorage.getItem(KEY);
  }

  private detect(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    const nav = navigator.language?.split('-')[0];
    return (environment.supportedLocales as readonly string[]).includes(nav) ? nav : null;
  }
}
