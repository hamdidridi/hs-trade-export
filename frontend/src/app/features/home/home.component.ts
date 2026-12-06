import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ClickTrackDirective } from '@core/directives/click-track.directive';
import { RevealDirective } from '@core/directives/reveal.directive';

interface Achievement { value: string; labelKey: string; }
interface Route       { title: string; region: string; image: string; }
interface Service     { key: string; icon: string; }
interface Step        { num: string; key: string; }
interface Insight     { key: string; image: string; }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule, ClickTrackDirective, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly achievements: Achievement[] = [
    { value: '15+', labelKey: 'hero.achievements.partners' },
    { value: '98%', labelKey: 'hero.achievements.satisfaction' },
    { value: '04',  labelKey: 'hero.achievements.continents' }
  ];

  readonly featuredRoutes: Route[] = [
    { title: 'Tunis — Rotterdam', region: 'Europe du Nord',
      image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=900&q=80&auto=format&fit=crop' },
    { title: 'Tunis — Dubaï',     region: 'Moyen-Orient',
      image: 'https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=900&q=80&auto=format&fit=crop' },
    { title: 'Tunis — Lagos',     region: 'Afrique de l\'Ouest',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=900&q=80&auto=format&fit=crop' },
    { title: 'Tunis — Marseille', region: 'Méditerranée',
      image: 'https://images.unsplash.com/photo-1554260570-e9689a3418b8?w=900&q=80&auto=format&fit=crop' },
    { title: 'Tunis — Istanbul',  region: 'Bosphore',
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80&auto=format&fit=crop' }
  ];

  readonly services: Service[] = [
    { key: 'export',        icon: 'M4 7l8 5 8-5M4 7v10l8 5 8-5V7M4 7l8-5 8 5' },
    { key: 'logistics',     icon: 'M3 7h13l4 4v6h-3a2 2 0 11-4 0H10a2 2 0 11-4 0H3z' },
    { key: 'sourcing',      icon: 'M11 4a7 7 0 105.5 11.3l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0011 4z' },
    { key: 'customs',       icon: 'M12 2l9 4v6c0 5-3.8 9.2-9 10-5.2-.8-9-5-9-10V6z' },
    { key: 'consulting',    icon: 'M12 2l3 6 6 .9-4.5 4.4 1 6.2L12 16.8 6.5 19.5l1-6.2L3 8.9 9 8z' }
  ];

  readonly process: Step[] = [
    { num: '01', key: 'analysis' },
    { num: '02', key: 'sourcing' },
    { num: '03', key: 'execution' },
    { num: '04', key: 'delivery' },
    { num: '05', key: 'support' }
  ];

  readonly insights: Insight[] = [
    { key: 'tunisia_hub',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=900&q=80&auto=format&fit=crop' },
    { key: 'eu_customs',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop' },
    { key: 'africa_sourcing',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=900&q=80&auto=format&fit=crop' }
  ];

  readonly hubs = [
    'tunis', 'marseille', 'rotterdam', 'istanbul', 'dubai',
    'dakar', 'lagos', 'barcelona', 'le_havre', 'alexandria',
    'casablanca', 'beirut'
  ];
}
