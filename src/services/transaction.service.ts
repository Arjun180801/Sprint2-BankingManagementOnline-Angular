import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transaction, TransactionType, TransactionStatus } from '../models/transaction.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  // Mock data for now
  private mockTransactions: Transaction[] = [
    {
      id: 1,
      fromAccountId: 1,
      toAccountId: 2,
      amount: 1000,
      type: TransactionType.TRANSFER,
      description: 'Transfer to checking account',
      status: TransactionStatus.COMPLETED,
      createdAt: new Date('2024-01-15'),
      processedAt: new Date('2024-01-15')
    },
    {
      id: 2,
      fromAccountId: 2,
      amount: 500,
      type: TransactionType.WITHDRAWAL,
      description: 'ATM withdrawal',
      status: TransactionStatus.COMPLETED,
      createdAt: new Date('2024-01-14'),
      processedAt: new Date('2024-01-14')
    },
    {
      id: 3,
      fromAccountId: 1,
      amount: 2000,
      type: TransactionType.DEPOSIT,
      description: 'Salary deposit',
      status: TransactionStatus.COMPLETED,
      createdAt: new Date('2024-01-13'),
      processedAt: new Date('2024-01-13')
    },
    {
      id: 4,
      fromAccountId: 3,
      toAccountId: 1,
      amount: 5000,
      type: TransactionType.TRANSFER,
      description: 'Payment received',
      status: TransactionStatus.PENDING,
      createdAt: new Date('2024-01-16')
    }
  ];

  constructor() {}

  /**
   * Get all transactions (mock)
   * TODO (Spring Boot): GET `${environment.apiUrl}/transactions`
   */
  getAllTransactions(): Observable<Transaction[]> {
    return of(this.mockTransactions);
  }

  /**
   * Get all transactions for a given user
   * TODO (Spring Boot): GET `${environment.apiUrl}/customers/${userId}/transactions`
   */
  getAllTransactionsByUser(userId: number): Observable<Transaction[]> {
    return of(
      [...this.mockTransactions].sort(
        (a, b) =>
          new Date(b.createdAt as any).getTime() -
          new Date(a.createdAt as any).getTime()
      )
    );
  }

  /**
   * Get all transactions for a given account
   */
  getTransactionsByAccountId(accountId: number): Observable<Transaction[]> {
    const tx = this.mockTransactions.filter(
      t => t.fromAccountId === accountId || t.toAccountId === accountId
    );
    return of(tx);
  }

  /**
   * Transfer money
   * TODO (Spring Boot): POST `${environment.apiUrl}/transactions/transfer`
   */
  transfer(payload: {
    fromAccountNumber: string;
    toAccountNumber: string;
    amount: number;
    description?: string;
  }): Observable<{ status: string }> {
    // Mock: pretend success
    return of({ status: 'OK' });
  }

  /**
   * Create deposit
   * TODO (Spring Boot): POST `${environment.apiUrl}/transactions/deposit`
   */
  createDeposit(deposit: {
    accountId: number;
    amount: number;
    description: string;
  }): Observable<Transaction> {
    const newTransaction: Transaction = {
      id: Math.max(...this.mockTransactions.map(t => t.id)) + 1,
      fromAccountId: deposit.accountId,
      amount: deposit.amount,
      type: TransactionType.DEPOSIT,
      description: deposit.description,
      status: TransactionStatus.COMPLETED,
      createdAt: new Date(),
      processedAt: new Date()
    };
    this.mockTransactions.push(newTransaction);
    return of(newTransaction);
  }

  /**
   * Create withdrawal
   * TODO (Spring Boot): POST `${environment.apiUrl}/transactions/withdrawal`
   */
  createWithdrawal(withdrawal: {
    accountId: number;
    amount: number;
    description: string;
  }): Observable<Transaction> {
    const newTransaction: Transaction = {
      id: Math.max(...this.mockTransactions.map(t => t.id)) + 1,
      fromAccountId: withdrawal.accountId,
      amount: withdrawal.amount,
      type: TransactionType.WITHDRAWAL,
      description: withdrawal.description,
      status: TransactionStatus.COMPLETED,
      createdAt: new Date(),
      processedAt: new Date()
    };
    this.mockTransactions.push(newTransaction);
    return of(newTransaction);
  }
}
