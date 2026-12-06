import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { ClickTrackDirective } from '@core/directives/click-track.directive';
import { RevealDirective } from '@core/directives/reveal.directive';

interface ServiceCard {
  key: string;
  image: string;
  featureKeys: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule, ClickTrackDirective, RevealDirective],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  readonly services: ServiceCard[] = [
    {
      key: 'export',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&q=80&auto=format&fit=crop',
      featureKeys: ['f1', 'f2', 'f3', 'f4']
    },
    {
      key: 'logistics',
      image: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=1200&q=80&auto=format&fit=crop',
      featureKeys: ['f1', 'f2', 'f3', 'f4']
    },
    {
      key: 'sourcing',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&auto=format&fit=crop',
      featureKeys: ['f1', 'f2', 'f3', 'f4']
    },
    {
      key: 'customs',
      image: 'https://images.unsplash.com/photo-1601158935942-52255782d322?w=1200&q=80&auto=format&fit=crop',
      featureKeys: ['f1', 'f2', 'f3', 'f4']
    }
  ];
}
