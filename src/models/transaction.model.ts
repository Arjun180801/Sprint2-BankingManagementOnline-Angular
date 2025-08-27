export interface Transaction {
  id: number;
  fromAccountId: number;
  toAccountId?: number;
  amount: number;
  type: TransactionType;
  description: string;
  status: TransactionStatus;
  createdAt: Date;
  processedAt?: Date;
}

export enum TransactionType {
  TRANSFER = 'TRANSFER',
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL'
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}