import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TransactionService } from '../../../services/transaction.service';
import { AuthService } from '../../../services/auth.service';
import { Transaction } from '../../../models/transaction.model';

@Component({
  selector: 'app-customer-transactions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.css']
})
export class CustomerTransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  loading = false;
  error: string | null = null;

  constructor(private txService: TransactionService, private auth: AuthService) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    if (!user) { return; }
    this.loading = true;
    // TODO (Spring Boot): GET {API}/customers/{customerId}/transactions
    // Replace mock call with HTTP request in TransactionService
    this.txService.getAllTransactionsByUser(user.id).subscribe({
      next: (data: Transaction[]) => { this.transactions = data; this.loading = false; },
      error: () => { this.error = 'Failed to load transactions'; this.loading = false; }
    });
  }

  downloadPdf(): void {
    // TODO: ensure jspdf is installed; this uses dynamic import to avoid SSR issues
    import('jspdf').then(({ jsPDF }) => {
      const doc = new jsPDF();
      doc.text('Transaction History', 14, 16);
      let y = 26;
      this.transactions.forEach((t, i) => {
        const line = `${i+1}. ${t.createdAt?.toString() || ''} | ${t.type} | ₹${t.amount?.toFixed(2)} | ${t.status} | ${t.description || ''}`;
        doc.text(line, 14, y);
        y += 8;
        if (y > 280) { doc.addPage(); y = 20; }
      });
      doc.save('transactions.pdf');
    });
  }
}
