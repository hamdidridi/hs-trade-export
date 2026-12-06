import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Arc { startLat: number; startLng: number; endLat: number; endLng: number; color: [string, string]; }

@Component({
  selector: 'app-globe',
  standalone: true,
  templateUrl: './globe.component.html',
  styleUrl: './globe.component.scss'
})
export class GlobeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) hostRef!: ElementRef<HTMLDivElement>;
  private readonly platformId = inject(PLATFORM_ID);
  private globe: any = null;
  private resizeObs?: ResizeObserver;

  async ngAfterViewInit(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = this.hostRef.nativeElement;

    const { default: Globe } = await import('globe.gl');
    const points = [
      { name: 'Tunis',     lat: 36.8,  lng: 10.2,  size: 0.9 },
      { name: 'Marseille', lat: 43.3,  lng: 5.4,   size: 0.6 },
      { name: 'Rotterdam', lat: 51.9,  lng: 4.5,   size: 0.6 },
      { name: 'Istanbul',  lat: 41.0,  lng: 28.9,  size: 0.6 },
      { name: 'Dubaï',     lat: 25.2,  lng: 55.3,  size: 0.6 },
      { name: 'Dakar',     lat: 14.7,  lng: -17.4, size: 0.5 },
      { name: 'Lagos',     lat: 6.5,   lng: 3.4,   size: 0.5 },
      { name: 'Barcelone', lat: 41.4,  lng: 2.2,   size: 0.5 }
    ];
    const arcs: Arc[] = points.slice(1).map(p => ({
      startLat: 36.8, startLng: 10.2, endLat: p.lat, endLng: p.lng,
      color: ['#B87333', '#D89A5C']
    }));

    this.globe = new Globe(el, { animateIn: true })
      .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-dark.jpg')
      .backgroundColor('rgba(0,0,0,0)')
      .atmosphereColor('#B87333')
      .atmosphereAltitude(0.20)
      .pointsData(points)
      .pointLat('lat').pointLng('lng').pointAltitude(0.02)
      .pointRadius((d: any) => d.size).pointColor(() => '#D89A5C')
      .pointsMerge(false)
      .arcsData(arcs)
      .arcColor('color')
      .arcDashLength(0.45)
      .arcDashGap(1.5)
      .arcDashInitialGap(() => Math.random())
      .arcDashAnimateTime(3500)
      .arcStroke(0.5)
      .arcAltitudeAutoScale(0.35);

    this.globe.width(el.clientWidth).height(el.clientHeight);
    const controls = this.globe.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;
    controls.enableZoom = false;
    this.globe.pointOfView({ lat: 25, lng: 15, altitude: 2.4 }, 0);

    this.resizeObs = new ResizeObserver(() => {
      this.globe?.width(el.clientWidth);
      this.globe?.height(el.clientHeight);
    });
    this.resizeObs.observe(el);
  }

  ngOnDestroy(): void {
    this.resizeObs?.disconnect();
    if (this.globe && typeof this.globe._destructor === 'function') this.globe._destructor();
  }
}
