import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';

export interface ContactPayload {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  subject: string;
  message: string;
  locale?: string;
  website?: string;  // honeypot
}

export type ContactStatus = 'NEW' | 'READ' | 'ARCHIVED';

export interface ContactMessageItem {
  id: number;
  fullName: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  subject: string;
  message: string;
  locale?: string | null;
  ipAddress?: string | null;
  status: ContactStatus;
  createdAt: string;
}

export interface AnalyticsSummary {
  totalClicks: number;
  from: string;
  to: string;
  topElements: { key: string; total: number }[];
  byPage: { key: string; total: number }[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  submitContact(payload: ContactPayload): Observable<{ id: number; status: string }> {
    return this.http.post<{ id: number; status: string }>(`${this.base}/contact`, payload);
  }

  login(username: string, password: string): Observable<{ token: string; expiresIn: number; username: string; role: string }> {
    return this.http.post<{ token: string; expiresIn: number; username: string; role: string }>(
      `${this.base}/admin/auth/login`, { username, password });
  }

  analyticsSummary(from?: string, to?: string): Observable<AnalyticsSummary> {
    const q = new URLSearchParams();
    if (from) q.set('from', from);
    if (to) q.set('to', to);
    const qs = q.toString() ? `?${q.toString()}` : '';
    return this.http.get<AnalyticsSummary>(`${this.base}/admin/analytics/summary${qs}`);
  }

  listContacts(status: ContactStatus = 'NEW'): Observable<ContactMessageItem[]> {
    return this.http.get<ContactMessageItem[]>(`${this.base}/admin/contact?status=${status}`);
  }

  updateContactStatus(id: number, status: ContactStatus): Observable<ContactMessageItem> {
    return this.http.patch<ContactMessageItem>(`${this.base}/admin/contact/${id}?status=${status}`, {});
  }
}
