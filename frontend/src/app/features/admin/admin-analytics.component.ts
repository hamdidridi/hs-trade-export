import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ApiService, AnalyticsSummary, ContactMessageItem, ContactStatus } from '@core/services/api.service';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  imports: [CommonModule, DatePipe, TranslateModule],
  templateUrl: './admin-analytics.component.html',
  styleUrl: './admin-analytics.component.scss'
})
export class AdminAnalyticsComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly summary = signal<AnalyticsSummary | null>(null);
  readonly loading = signal(true);

  readonly activeTab = signal<'analytics' | 'messages'>('analytics');
  readonly statusFilter = signal<ContactStatus>('NEW');
  readonly contacts = signal<ContactMessageItem[]>([]);
  readonly contactsLoading = signal(false);
  readonly statuses: readonly ContactStatus[] = ['NEW', 'READ', 'ARCHIVED'];

  ngOnInit(): void {
    this.api.analyticsSummary().subscribe({
      next: s => {
        this.summary.set(s);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
    this.loadContacts('NEW');
  }

  selectTab(tab: 'analytics' | 'messages'): void {
    this.activeTab.set(tab);
    if (tab === 'messages') {
      this.loadContacts(this.statusFilter());
    }
  }

  loadContacts(status: ContactStatus): void {
    this.statusFilter.set(status);
    this.contactsLoading.set(true);
    this.api.listContacts(status).subscribe({
      next: list => {
        this.contacts.set(list);
        this.contactsLoading.set(false);
      },
      error: () => this.contactsLoading.set(false)
    });
  }

  setStatus(id: number, nextStatus: ContactStatus): void {
    this.api.updateContactStatus(id, nextStatus).subscribe({
      next: () => {
        this.contacts.update(items => items.filter(m => m.id !== id));
      }
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
