import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [TranslateModule, RevealDirective],
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.scss'
})
export class LegalComponent {}
