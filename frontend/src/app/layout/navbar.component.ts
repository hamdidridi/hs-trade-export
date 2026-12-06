import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { LocaleService } from '../core/services/locale.service';
import { ClickTrackDirective } from '../core/directives/click-track.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslateModule, ClickTrackDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private readonly locale = inject(LocaleService);
  readonly langs = ['fr', 'en', 'it'] as const;
  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);

  current(): string { return this.locale.current(); }
  switch(l: string): void { this.locale.use(l); }

  @HostListener('window:scroll')
  onScroll(): void { this.scrolled.set(window.scrollY > 20); }
}
