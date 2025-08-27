import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AuditLog } from '../models/audit-log.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuditLogService {
  // Mock data
  private mockAuditLogs: AuditLog[] = [
    {
      id: 1,
      action: 'CREATE',
      tableName: 'customers',
      recordId: 1,
      newValues: { firstName: 'John', lastName: 'Doe' },
      modifiedBy: 'admin',
      modifiedAt: new Date('2024-01-15T10:30:00'),
      ipAddress: '192.168.1.100'
    },
    {
      id: 2,
      action: 'UPDATE',
      tableName: 'accounts',
      recordId: 1,
      oldValues: { balance: 10000 },
      newValues: { balance: 15000 },
      modifiedBy: 'employee',
      modifiedAt: new Date('2024-01-15T14:15:00'),
      ipAddress: '192.168.1.101'
    },
    {
      id: 3,
      action: 'CREATE',
      tableName: 'transactions',
      recordId: 1,
      newValues: { amount: 1000, type: 'TRANSFER' },
      modifiedBy: 'customer',
      modifiedAt: new Date('2024-01-16T09:45:00'),
      ipAddress: '192.168.1.102'
    },
    {
      id: 4,
      action: 'DELETE',
      tableName: 'customers',
      recordId: 5,
      oldValues: { firstName: 'Test', lastName: 'User' },
      modifiedBy: 'admin',
      modifiedAt: new Date('2024-01-16T16:20:00'),
      ipAddress: '192.168.1.100'
    }
  ];

  constructor() { }

  getAllAuditLogs(): Observable<AuditLog[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<AuditLog[]>(`${environment.apiUrl}/audit-logs`);
    return of(this.mockAuditLogs);
  }

  getAuditLogsByTable(tableName: string): Observable<AuditLog[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<AuditLog[]>(`${environment.apiUrl}/audit-logs/table/${tableName}`);
    const logs = this.mockAuditLogs.filter(log => log.tableName === tableName);
    return of(logs);
  }

  getAuditLogsByUser(username: string): Observable<AuditLog[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<AuditLog[]>(`${environment.apiUrl}/audit-logs/user/${username}`);
    const logs = this.mockAuditLogs.filter(log => log.modifiedBy === username);
    return of(logs);
  }

  filterAuditLogs(action?: string, tableName?: string, dateFrom?: Date, dateTo?: Date): Observable<AuditLog[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<AuditLog[]>(`${environment.apiUrl}/audit-logs/filter?...`);
    let filtered = [...this.mockAuditLogs];
    if (action) {
      filtered = filtered.filter(log => log.action === action);
    }
    if (tableName) {
      filtered = filtered.filter(log => log.tableName === tableName);
    }
    if (dateFrom) {
      filtered = filtered.filter(log => log.modifiedAt >= dateFrom);
    }
    if (dateTo) {
      filtered = filtered.filter(log => log.modifiedAt <= dateTo);
    }
    return of(filtered);
  }
}