import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../services/notification.service';
import { Notification } from '../../../models/notification.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  items: Notification[] = [];
  loading = true;

  constructor(private svc: NotificationService) {}

  ngOnInit(): void {
    this.svc.listByUser(1).subscribe(list => {
      this.items = list;
      this.loading = false;
    });
  }

  markRead(id: number) {
    this.svc.markRead(id).subscribe(() => {
      this.items = this.items.map(n => n.id === id ? { ...n, read: true } : n);
    });
  }
}
