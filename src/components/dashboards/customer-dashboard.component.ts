import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AccountService } from '../../services/account.service';
import { TransactionService } from '../../services/transaction.service';
import { AuthService } from '../../services/auth.service';
import { Account } from '../../models/account.model';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-dashboard.component.html',
  styleUrls: ['./customer-dashboard.component.css']
})
export class CustomerDashboardComponent implements OnInit {
  accounts: Account[] = [];
  recentTransactions: Transaction[] = [];
  currentUserName = '';

  constructor(
    private accountService: AccountService,
    private transactionService: TransactionService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    this.currentUserName = currentUser?.fullName || 'Customer';
    
    this.loadCustomerAccounts();
    this.loadRecentTransactions();
  }

  private loadCustomerAccounts(): void {
    // TODO: In real implementation, get customer ID from current user
    const customerId = 1; // Mock customer ID
    this.accountService.getAccountsByCustomerId(customerId).subscribe(accounts => {
      this.accounts = accounts;
      
      // Load transactions for all accounts
      if (accounts.length > 0) {
        this.loadTransactionsForAccounts(accounts);
      }
    });
  }

  private loadRecentTransactions(): void {
    this.transactionService.getAllTransactions().subscribe(transactions => {
      // TODO: Filter by customer's accounts only
      this.recentTransactions = transactions
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4);
    });
  }

  private loadTransactionsForAccounts(accounts: Account[]): void {
    const accountIds = accounts.map(acc => acc.id);
    this.transactionService.getAllTransactions().subscribe(transactions => {
      this.recentTransactions = transactions
        .filter(t => accountIds.includes(t.fromAccountId) || (t.toAccountId && accountIds.includes(t.toAccountId)))
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4);
    });
  }

  getTransactionDescription(transaction: Transaction): string {
    switch (transaction.type) {
      case 'DEPOSIT':
        return transaction.description || 'Deposit';
      case 'WITHDRAWAL':
        return transaction.description || 'Withdrawal';
      case 'TRANSFER':
        return transaction.description || 'Transfer';
      default:
        return 'Transaction';
    }
  }
}