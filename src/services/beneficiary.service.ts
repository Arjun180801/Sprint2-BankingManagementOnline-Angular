import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Beneficiary } from '../models/beneficiary.model';

@Injectable({ providedIn: 'root' })
export class BeneficiaryService {
  private list: Beneficiary[] = [
    { id: 1, userId: 1, nickname: 'My Savings', accountNumber: 'ACC-001-001', ifsc: 'SBIN000001', bankName: 'SBI', branch: 'MG Road', createdAt: new Date() }
  ];

  listByUser(userId: number): Observable<Beneficiary[]> {
    // TODO: GET /customers/{id}/beneficiaries
    return of(this.list);
  }

  add(userId: number, b: Omit<Beneficiary, 'id'|'userId'|'createdAt'>): Observable<Beneficiary> {
    // TODO: POST /customers/{id}/beneficiaries
    const created: Beneficiary = { id: Math.max(...this.list.map(x=>x.id))+1, userId, createdAt: new Date(), ...b };
    this.list.push(created);
    return of(created);
  }

  update(id: number, b: Partial<Beneficiary>): Observable<Beneficiary> {
    // TODO: PUT /beneficiaries/{id}
    this.list = this.list.map(x => x.id === id ? { ...x, ...b } : x);
    return of(this.list.find(x=>x.id===id)!);
  }

  remove(id: number): Observable<{ status: string }> {
    // TODO: DELETE /beneficiaries/{id}
    this.list = this.list.filter(x => x.id !== id);
    return of({ status: 'OK' });
  }
}
