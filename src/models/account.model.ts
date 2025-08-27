export interface Account {
  id: number;
  accountNumber: string;
  accountType: AccountType;
  balance: number;
  minBalance: number;
  status: AccountStatus;
  customerId: number;
  customerName?: string;
  createdAt: Date;
  updatedAt: Date;
  ifsc?: string;
  branch?: string;
}

export enum AccountType {
  SAVINGS = 'SAVINGS',
  CHECKING = 'CHECKING',
  BUSINESS = 'BUSINESS'
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  FROZEN = 'FROZEN',
  CLOSED = 'CLOSED'
}