import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pending-approvals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-approvals.component.html',
  styleUrls: ['./pending-approvals.component.css']
})
export class PendingApprovalsComponent {
  approvals = [
    { id: 201, accountNo: 'ACC101', customerName: 'John Doe', type: 'TRANSFER', amount: 3000, status: 'PENDING' },
    { id: 202, accountNo: 'ACC102', customerName: 'Jane Smith', type: 'WITHDRAWAL', amount: 1500, status: 'PENDING' }
  ]; // 🔹 Placeholder data

  approve(tx: any) {
    tx.status = 'APPROVED'; // 🔹 update status locally
    alert(`Approved transaction ${tx.id} (backend integration needed)`);
  }

  reject(tx: any) {
    tx.status = 'REJECTED'; // 🔹 update status locally
    alert(`Rejected transaction ${tx.id} (backend integration needed)`);
  }
}
