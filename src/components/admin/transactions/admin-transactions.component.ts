import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../../services/transaction.service';
import { Transaction, TransactionType, TransactionStatus } from '../../../models/transaction.model';

@Component({
  selector: 'app-admin-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-transactions.component.html',
  styleUrls: ['./admin-transactions.component.css']
})
export class AdminTransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filtered: Transaction[] = [];

  // Filters
  typeFilter: string = '';
  statusFilter: string = '';
  dateFrom?: string;
  dateTo?: string;
  searchAccount: string = '';

  constructor(private txService: TransactionService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  private loadTransactions(): void {
    // TODO: Replace with HTTP GET /transactions
    this.txService.getAllTransactions().subscribe(data => {
      this.transactions = data;
      this.filtered = data;
    });
  }

  applyFilters(): void {
    this.filtered = this.transactions.filter(tx => {
      const matchType = !this.typeFilter || tx.type === this.typeFilter;
      const matchStatus = !this.statusFilter || tx.status === this.statusFilter;
      const matchAccount = !this.searchAccount ||
        tx.fromAccountId?.toString() === this.searchAccount ||
        tx.toAccountId?.toString() === this.searchAccount;

      let matchDate = true;
      if (this.dateFrom) {
        matchDate = new Date(tx.createdAt) >= new Date(this.dateFrom);
      }
      if (matchDate && this.dateTo) {
        matchDate = new Date(tx.createdAt) <= new Date(this.dateTo);
      }

      return matchType && matchStatus && matchAccount && matchDate;
    });
  }

  resetFilters(): void {
    this.typeFilter = '';
    this.statusFilter = '';
    this.searchAccount = '';
    this.dateFrom = undefined;
    this.dateTo = undefined;
    this.filtered = this.transactions;
  }
}
