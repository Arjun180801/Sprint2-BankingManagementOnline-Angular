import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-transactions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-transactions.component.html',
  styleUrls: ['./employee-transactions.component.css']
})
export class EmployeeTransactionsComponent {
  transactions = [
    { id: 'TX1001', accountNo: 'AC12345', customerName: 'John Doe', type: 'DEPOSIT', amount: 5000, status: 'COMPLETED' },
    { id: 'TX1002', accountNo: 'AC12346', customerName: 'Jane Smith', type: 'WITHDRAWAL', amount: 2000, status: 'PENDING' },
    { id: 'TX1003', accountNo: 'AC12347', customerName: 'David Brown', type: 'TRANSFER', amount: 1000, status: 'FAILED' }
  ]; // 🔹 Placeholder data
}
