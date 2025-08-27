import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Statement } from '../models/statement.model';

@Injectable({ providedIn: 'root' })
export class StatementService {
  private statements: Statement[] = [
    { id: 1, userId: 1, month: 7, year: 2025, generatedAt: new Date('2025-08-01') },
    { id: 2, userId: 1, month: 6, year: 2025, generatedAt: new Date('2025-07-01') },
  ];

  listByUser(userId: number): Observable<Statement[]> {
    // TODO: GET /customers/{id}/statements
    return of(this.statements.sort((a,b)=> +b.generatedAt - +a.generatedAt));
  }

  download(userId: number, month: number, year: number): Observable<Blob> {
    // TODO: GET /customers/{id}/statements?month=&year=  (returns PDF)
    const blob = new Blob([`Statement ${month}/${year}`], { type: 'application/pdf' });
    return of(blob);
  }
}
