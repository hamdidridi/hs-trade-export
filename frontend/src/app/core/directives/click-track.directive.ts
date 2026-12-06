import { Directive, HostListener, Input, inject, ElementRef } from '@angular/core';
import { AnalyticsService } from '../services/analytics.service';

@Directive({
  selector: '[appClickTrack]',
  standalone: true
})
export class ClickTrackDirective {
  private readonly analytics = inject(AnalyticsService);
  private readonly host = inject(ElementRef<HTMLElement>);

  @Input({ required: true, alias: 'appClickTrack' }) elementId!: string;
  @Input('appClickTrackLabel') label?: string;

  @HostListener('click')
  onClick(): void {
    const label = this.label ?? this.host.nativeElement.innerText?.trim().slice(0, 120);
    this.analytics.track(this.elementId, label);
  }
}
