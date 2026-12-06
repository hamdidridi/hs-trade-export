import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ClickTrackDirective } from '@core/directives/click-track.directive';
import { RevealDirective } from '@core/directives/reveal.directive';

interface MarketItem {
  key: string;
  image: string;
  text_key: string;
  hubKeys: string[];
  stat: { value: string; labelKey: string };
}

@Component({
  selector: 'app-markets',
  standalone: true,
  imports: [CommonModule, TranslateModule, ClickTrackDirective, RevealDirective],
  templateUrl: './markets.component.html',
  styleUrl: './markets.component.scss'
})
export class MarketsComponent {
  readonly items: MarketItem[] = [
    {
      key: 'europe',
      image: 'assets/images/Europe.png',
      text_key: 'markets.europe.text',
      hubKeys: ['marseille', 'rotterdam', 'barcelona', 'le_havre', 'antwerp', 'genoa'],
      stat: { value: '12+', labelKey: 'markets.europe.stat_label' }
    },
    {
      key: 'africa',
      image: 'assets/images/Moyen-Orient.png',
      text_key: 'markets.africa.text',
      hubKeys: ['dakar', 'lagos', 'casablanca', 'alexandria', 'abidjan', 'douala'],
      stat: { value: '08+', labelKey: 'markets.africa.stat_label' }
    },
    {
      key: 'middle_east',
      image: 'assets/images/Dubai.png',
      text_key: 'markets.middle_east.text',
      hubKeys: ['dubai', 'istanbul', 'beirut', 'riyadh', 'doha', 'jeddah'],
      stat: { value: '06+', labelKey: 'markets.middle_east.stat_label' }
    }
  ];
}
