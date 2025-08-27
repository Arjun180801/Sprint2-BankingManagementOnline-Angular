export interface Beneficiary {
  id: number;
  userId: number;
  nickname: string;
  accountNumber: string;
  ifsc: string;
  bankName?: string;
  branch?: string;
  createdAt: Date;
}
