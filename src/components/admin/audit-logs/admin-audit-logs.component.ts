import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';

interface AuditLog {
  id: number;
  user: string;
  action: string;
  timestamp: Date;
}

@Component({
  selector: 'app-admin-audit-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-audit-logs.component.html',
  styleUrls: ['./admin-audit-logs.component.css']
})
export class AdminAuditLogsComponent implements OnInit {
  logs$: Observable<AuditLog[]> = of([]);

  ngOnInit(): void {
    this.loadAuditLogs();
  }

  private loadAuditLogs(): void {
    // TODO: Replace with HTTP GET /audit-logs (Spring Boot endpoint)
    this.logs$ = of([
      { id: 1, user: 'admin', action: 'Logged in', timestamp: new Date('2024-08-10T10:30:00') },
      { id: 2, user: 'employee1', action: 'Created new customer', timestamp: new Date('2024-08-09T14:20:00') },
      { id: 3, user: 'admin', action: 'Updated role permissions', timestamp: new Date('2024-08-08T09:15:00') }
    ]);
  }
}
