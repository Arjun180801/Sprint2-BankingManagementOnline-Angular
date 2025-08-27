import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SupportTicket } from '../models/support-ticket.model';

@Injectable({ providedIn: 'root' })
export class SupportService {
  private tickets: SupportTicket[] = [];

  listByUser(userId: number): Observable<SupportTicket[]> {
    // TODO: GET /tickets?userId=
    return of(this.tickets);
  }

  create(userId: number, subject: string, message: string): Observable<SupportTicket> {
    // TODO: POST /tickets
    const t: SupportTicket = {
      id: this.tickets.length + 1, userId, subject, message, status: 'OPEN', createdAt: new Date()
    };
    this.tickets.push(t);
    return of(t);
  }
}
