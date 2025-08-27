import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User, Role } from '../models/user.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  // Mock users for testing
  private mockUsers: User[] = [
    {
      id: 1,
      username: 'admin',
      email: 'admin@bank.com',
      fullName: 'Admin User',
      role: { id: 1, name: 'ADMIN', permissions: ['*'] },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 2,
      username: 'employee',
      email: 'employee@bank.com',
      fullName: 'Employee User',
      role: { id: 2, name: 'EMPLOYEE', permissions: ['customers', 'accounts', 'transactions'] },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 3,
      username: 'customer',
      email: 'customer@bank.com',
      fullName: 'Customer User',
      role: { id: 3, name: 'CUSTOMER', permissions: ['view_accounts', 'view_transactions'] },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  constructor() {
    // Check for stored user session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  login(username: string, password: string): Observable<User> {
    // TODO: Replace with actual HTTP call to environment.apiUrl/auth/login
    // return this.http.post<User>(`${environment.apiUrl}/auth/login`, { username, password });
    
    // Mock authentication - passwords are 'password' for all users
    const user = this.mockUsers.find(u => u.username === username);
    if (user && password === 'password') {
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.currentUserSubject.next(user);
      return of(user);
    }
    throw new Error('Invalid credentials');
  }

  logout(): void {
    // TODO: Add HTTP call to backend logout endpoint
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  hasRole(roleName: string): boolean {
    const user = this.getCurrentUser();
    return user?.role.name === roleName;
  }

  hasPermission(permission: string): boolean {
    const user = this.getCurrentUser();
    return user?.role.permissions.includes('*') || user?.role.permissions.includes(permission) || false;
  }
}