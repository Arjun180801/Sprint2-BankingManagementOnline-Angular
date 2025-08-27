import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Notification } from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private items: Notification[] = [
    { id: 1, userId: 1, type: 'TRANSACTION', title: '₹1,000 Debited', message: 'To ACC-001-002', createdAt: new Date(), read: false },
    { id: 2, userId: 1, type: 'LOW_BALANCE', title: 'Low Balance Alert', message: 'Your account fell below ₹1,000', createdAt: new Date(), read: true },
  ];

  listByUser(userId: number): Observable<Notification[]> {
    // TODO: GET /customers/{id}/notifications
    return of(this.items.sort((a,b)=> +b.createdAt - +a.createdAt));
  }

  markRead(id: number): Observable<{ status: string }> {
    // TODO: PATCH /notifications/{id}
    this.items = this.items.map(n => n.id === id ? { ...n, read: true } : n);
    return of({ status: 'OK' });
  }
}
