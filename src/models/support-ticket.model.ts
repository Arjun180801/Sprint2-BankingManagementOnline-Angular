export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface SupportTicket {
  id: number;
  userId: number;
  subject: string;
  message: string;
  createdAt: Date;
  status: TicketStatus;
}
