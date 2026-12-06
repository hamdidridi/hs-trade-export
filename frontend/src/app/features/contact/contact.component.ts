import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ApiService, ContactPayload } from '@core/services/api.service';
import { ClickTrackDirective } from '@core/directives/click-track.directive';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule, ClickTrackDirective, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);
  private readonly translate = inject(TranslateService);

  readonly sending = signal(false);
  readonly success = signal(false);
  readonly error   = signal(false);

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(150)]],
    email:    ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    company:  [''],
    phone:    [''],
    subject:  ['', [Validators.required, Validators.maxLength(200)]],
    message:  ['', [Validators.required, Validators.maxLength(5000)]],
    website:  ['']
  });

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.sending.set(true); this.success.set(false); this.error.set(false);
    const payload: ContactPayload = { ...this.form.getRawValue(), locale: this.translate.currentLang };
    this.api.submitContact(payload).subscribe({
      next: () => { this.sending.set(false); this.success.set(true); this.form.reset(); },
      error: () => { this.sending.set(false); this.error.set(true); }
    });
  }
}
