import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [TranslateModule, RevealDirective],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss'
})
export class PrivacyComponent {}
