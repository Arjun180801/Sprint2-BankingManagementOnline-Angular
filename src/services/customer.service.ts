import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Customer } from '../models/customer.model';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  // Mock data
  private mockCustomers: Customer[] = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@email.com',
      phone: '+1-555-0101',
      ssn: '***-**-1234',
      dateOfBirth: new Date('1985-06-15'),
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@email.com',
      phone: '+1-555-0102',
      ssn: '***-**-5678',
      dateOfBirth: new Date('1990-03-22'),
      address: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'USA'
      },
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: 3,
      firstName: 'Bob',
      lastName: 'Johnson',
      email: 'bob.johnson@email.com',
      phone: '+1-555-0103',
      ssn: '***-**-9012',
      dateOfBirth: new Date('1978-12-10'),
      address: {
        street: '789 Pine St',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        country: 'USA'
      },
      isActive: false,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  constructor() { }

  getAllCustomers(): Observable<Customer[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<Customer[]>(`${environment.apiUrl}/customers`);
    return of(this.mockCustomers);
  }

  getCustomerById(id: number): Observable<Customer> {
    // TODO: Replace with HTTP call
    // return this.http.get<Customer>(`${environment.apiUrl}/customers/${id}`);
    const customer = this.mockCustomers.find(c => c.id === id);
    if (!customer) {
      throw new Error('Customer not found');
    }
    return of(customer);
  }

  createCustomer(customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Observable<Customer> {
    // TODO: Replace with HTTP call
    // return this.http.post<Customer>(`${environment.apiUrl}/customers`, customer);
    const newCustomer: Customer = {
      ...customer,
      id: Math.max(...this.mockCustomers.map(c => c.id)) + 1,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockCustomers.push(newCustomer);
    return of(newCustomer);
  }

  updateCustomer(id: number, customer: Partial<Customer>): Observable<Customer> {
    // TODO: Replace with HTTP call
    // return this.http.put<Customer>(`${environment.apiUrl}/customers/${id}`, customer);
    const index = this.mockCustomers.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Customer not found');
    }
    this.mockCustomers[index] = { ...this.mockCustomers[index], ...customer, updatedAt: new Date() };
    return of(this.mockCustomers[index]);
  }

  deleteCustomer(id: number): Observable<void> {
    // TODO: Replace with HTTP call
    // return this.http.delete<void>(`${environment.apiUrl}/customers/${id}`);
    const index = this.mockCustomers.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Customer not found');
    }
    this.mockCustomers.splice(index, 1);
    return of();
  }

  searchCustomers(searchTerm: string): Observable<Customer[]> {
    // TODO: Replace with HTTP call
    // return this.http.get<Customer[]>(`${environment.apiUrl}/customers/search?q=${searchTerm}`);
    const filtered = this.mockCustomers.filter(c =>
      c.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.state.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return of(filtered);
  }
}