import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Account, AccountType, AccountStatus } from '../models/account.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  // Mock data
  private mockAccounts: Account[] = [
    {
      id: 1,
      accountNumber: 'ACC-001-001',
      accountType: AccountType.SAVINGS,
      balance: 15000,
      minBalance: 1000,
      status: AccountStatus.ACTIVE,
      customerId: 1,
      customerName: 'John Doe',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 2,
      accountNumber: 'ACC-001-002',
      accountType: AccountType.CHECKING,
      balance: 5000,
      minBalance: 500,
      status: AccountStatus.ACTIVE,
      customerId: 1,
      customerName: 'John Doe',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 3,
      accountNumber: 'ACC-002-001',
      accountType: AccountType.SAVINGS,
      balance: 25000,
      minBalance: 1000,
      status: AccountStatus.ACTIVE,
      customerId: 2,
      customerName: 'Jane Smith',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 4,
      accountNumber: 'ACC-003-001',
      accountType: AccountType.BUSINESS,
      balance: 100000,
      minBalance: 5000,
      status: AccountStatus.FROZEN,
      customerId: 3,
      customerName: 'Bob Johnson',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  constructor() { }

  getAllAccounts(): Observable<Account[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<Account[]>(`${environment.apiUrl}/accounts`);
    return of(this.mockAccounts);
  }

  getAccountById(id: number): Observable<Account> {
    // TODO: Replace with HTTP call
    // return this.http.get<Account>(`${environment.apiUrl}/accounts/${id}`);
    const account = this.mockAccounts.find(a => a.id === id);
    if (!account) {
      throw new Error('Account not found');
    }
    return of(account);
  }

  getAccountsByCustomerId(customerId: number): Observable<Account[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<Account[]>(`${environment.apiUrl}/accounts/customer/${customerId}`);
    const accounts = this.mockAccounts.filter(a => a.customerId === customerId);
    return of(accounts);
  }

  createAccount(account: Omit<Account, 'id' | 'accountNumber' | 'createdAt' | 'updatedAt'>): Observable<Account> {
    // TODO: Replace with HTTP call
    // return this.http.post<Account>(`${environment.apiUrl}/accounts`, account);
    const newAccount: Account = {
      ...account,
      id: Math.max(...this.mockAccounts.map(a => a.id)) + 1,
      accountNumber: `ACC-${account.customerId.toString().padStart(3, '0')}-${Math.random().toString().slice(2, 5)}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockAccounts.push(newAccount);
    return of(newAccount);
  }

  updateAccount(id: number, account: Partial<Account>): Observable<Account> {
    // TODO: Replace with HTTP call
    // return this.http.put<Account>(`${environment.apiUrl}/accounts/${id}`, account);
    const index = this.mockAccounts.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Account not found');
    }
    this.mockAccounts[index] = { ...this.mockAccounts[index], ...account, updatedAt: new Date() };
    return of(this.mockAccounts[index]);
  }

  filterAccounts(type?: AccountType, status?: AccountStatus): Observable<Account[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<Account[]>(`${environment.apiUrl}/accounts/filter?type=${type}&status=${status}`);
    let filtered = [...this.mockAccounts];
    if (type) {
      filtered = filtered.filter(a => a.accountType === type);
    }
    if (status) {
      filtered = filtered.filter(a => a.status === status);
    }
    return of(filtered);
  }
}