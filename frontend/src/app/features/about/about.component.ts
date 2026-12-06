import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith, switchMap } from 'rxjs';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, TranslateModule, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  private readonly translate = inject(TranslateService);

  readonly paragraphs = toSignal(
    this.translate.onLangChange.pipe(
      startWith(null),
      switchMap(() => this.translate.get('vision.body')),
      map((body: string) => body.split('\n\n'))
    ),
    { initialValue: [] as string[] }
  );

  readonly values = [
    { num: '01', key: 'excellence' },
    { num: '02', key: 'precision' },
    { num: '03', key: 'vision' },
    { num: '04', key: 'partnership' }
  ];
}
