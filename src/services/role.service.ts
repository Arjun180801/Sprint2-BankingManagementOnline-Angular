import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Role } from '../models/user.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  // Mock data
  private mockRoles: Role[] = [
    {
      id: 1,
      name: 'ADMIN',
      permissions: ['*'] // All permissions
    },
    {
      id: 2,
      name: 'EMPLOYEE',
      permissions: [
        'customers.read',
        'customers.write',
        'accounts.read',
        'accounts.write',
        'transactions.read',
        'transactions.write',
        'audit_logs.read'
      ]
    },
    {
      id: 3,
      name: 'CUSTOMER',
      permissions: [
        'accounts.read.own',
        'transactions.read.own',
        'transactions.create.own'
      ]
    }
  ];

  constructor() { }

  getAllRoles(): Observable<Role[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<Role[]>(`${environment.apiUrl}/roles`);
    return of(this.mockRoles);
  }

  getRoleById(id: number): Observable<Role> {
    // TODO: Replace with HTTP call
    // return this.http.get<Role>(`${environment.apiUrl}/roles/${id}`);
    const role = this.mockRoles.find(r => r.id === id);
    if (!role) {
      throw new Error('Role not found');
    }
    return of(role);
  }

  createRole(role: Omit<Role, 'id'>): Observable<Role> {
    // TODO: Replace with HTTP call
    // return this.http.post<Role>(`${environment.apiUrl}/roles`, role);
    const newRole: Role = {
      ...role,
      id: Math.max(...this.mockRoles.map(r => r.id)) + 1
    };
    this.mockRoles.push(newRole);
    return of(newRole);
  }

  updateRole(id: number, role: Partial<Role>): Observable<Role> {
    // TODO: Replace with HTTP call
    // return this.http.put<Role>(`${environment.apiUrl}/roles/${id}`, role);
    const index = this.mockRoles.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Role not found');
    }
    this.mockRoles[index] = { ...this.mockRoles[index], ...role };
    return of(this.mockRoles[index]);
  }

  deleteRole(id: number): Observable<void> {
    // TODO: Replace with HTTP call
    // return this.http.delete<void>(`${environment.apiUrl}/roles/${id}`);
    const index = this.mockRoles.findIndex(r => r.id === id);
    if (index === -1) {
      throw new Error('Role not found');
    }
    this.mockRoles.splice(index, 1);
    return of();
  }
}