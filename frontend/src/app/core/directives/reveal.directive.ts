import { Directive, ElementRef, Input, OnInit, OnDestroy, inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Fade-up-on-scroll reveal.
 * Usage:  <div appReveal>...</div>
 *         <div appReveal="fade" [revealDelay]="200">...</div>
 *         <div appReveal="clip">...</div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  @Input('appReveal') mode: 'up' | 'fade' | 'clip' | '' = 'up';
  @Input() revealDelay: number = 0;
  @Input() revealThreshold: number = 0.15;
  @Input() revealOnce: boolean = true;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const el = this.host.nativeElement;
    const initClass = this.initClass();
    const visClass = this.visibleClass();

    this.renderer.addClass(el, initClass);
    if (this.revealDelay > 0) {
      this.renderer.setStyle(el, '--reveal-delay', `${this.revealDelay}ms`);
    }

    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this.renderer.addClass(el, visClass);
          if (this.revealOnce) this.observer?.unobserve(el);
        } else if (!this.revealOnce) {
          this.renderer.removeClass(el, visClass);
        }
      }
    }, { threshold: this.revealThreshold, rootMargin: '0px 0px -60px 0px' });

    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private initClass(): string {
    switch (this.mode) {
      case 'fade': return 'reveal-fade-init';
      case 'clip': return 'reveal-clip-init';
      default:     return 'reveal-init';
    }
  }
  private visibleClass(): string {
    switch (this.mode) {
      case 'fade': return 'reveal-fade-visible';
      case 'clip': return 'reveal-clip-visible';
      default:     return 'reveal-visible';
    }
  }
}
