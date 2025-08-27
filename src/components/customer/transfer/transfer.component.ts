import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TransactionService } from '../../../services/transaction.service';

@Component({
  selector: 'app-transfer-money',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './transfer.component.html',
  styleUrls: ['./transfer.component.css']
})
export class TransferMoneyComponent {
  model = {
    fromAccount: '',
    toAccount: '',
    amount: null as number | null,
    description: ''
  };
  submitting = false;
  message: string | null = null;
  error: string | null = null;

  constructor(private txService: TransactionService){}

  submit(): void {
    this.message = null;
    this.error = null;
    // Basic validations (beginner-friendly)
    if (!this.model.fromAccount || !this.model.toAccount || !this.model.amount) {
      this.error = 'Please fill all required fields.';
      return;
    }
    if (this.model.amount! <= 0) {
      this.error = 'Amount must be greater than 0.';
      return;
    }
    this.submitting = true;
    // TODO (Spring Boot): POST {API}/transactions/transfer
    // Replace mock call with real HTTP in TransactionService.transfer(...)
    this.txService.transfer({
      fromAccountNumber: this.model.fromAccount,
      toAccountNumber: this.model.toAccount,
      amount: this.model.amount!,
      description: this.model.description
    }).subscribe({
      next: (res: { status: string }) => { this.message = 'Transfer request submitted (placeholder).'; this.submitting = false; },
      error: () => { this.error = 'Transfer failed (placeholder).'; this.submitting = false; }
    });
  }
}
