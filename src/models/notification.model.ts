export interface Notification {
  id: number;
  userId: number;
  type: 'TRANSACTION' | 'LOW_BALANCE' | 'SECURITY' | 'GENERAL';
  title: string;
  message: string;
  createdAt: Date;
  read: boolean;
}
