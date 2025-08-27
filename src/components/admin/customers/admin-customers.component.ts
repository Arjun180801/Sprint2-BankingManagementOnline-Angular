import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';

interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
}

@Component({
  selector: 'app-admin-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-customers.component.html',
  styleUrls: ['./admin-customers.component.css']
})
export class AdminCustomersComponent {
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];

  newCustomer: Customer = { id: 0, fullName: '', email: '', phone: '' };
  editingCustomer: Customer | null = null;
  searchTerm: string = '';

  constructor() {
    this.loadCustomers();
  }

  // ✅ Load customers (placeholder, replace with backend later)
  loadCustomers(): void {
    of([
      { id: 1, fullName: 'John Doe', email: 'john@example.com', phone: '1234567890' },
      { id: 2, fullName: 'Jane Smith', email: 'jane@example.com', phone: '9876543210' }
    ]).subscribe(data => {
      this.customers = data;
      this.filteredCustomers = data;
    });
  }

  // ✅ Add customer
  addCustomer(): void {
    if (!this.newCustomer.fullName.trim()) return;

    const newId = this.customers.length > 0 ? Math.max(...this.customers.map(c => c.id)) + 1 : 1;
    const customerToAdd: Customer = { ...this.newCustomer, id: newId };

    this.customers.push(customerToAdd);
    this.filterCustomers();

    this.newCustomer = { id: 0, fullName: '', email: '', phone: '' };

    // TODO: Replace with backend POST /customers
  }

  // ✅ Edit customer
  editCustomer(customer: Customer): void {
    this.editingCustomer = { ...customer };
  }

  // ✅ Save edited customer
  updateCustomer(): void {
    if (!this.editingCustomer) return;

    const index = this.customers.findIndex(c => c.id === this.editingCustomer!.id);
    if (index > -1) {
      this.customers[index] = { ...this.editingCustomer };
    }
    this.editingCustomer = null;

    // TODO: Replace with backend PUT /customers/{id}
  }

  // ✅ Cancel editing
  cancelEdit(): void {
    this.editingCustomer = null;
  }

  // ✅ Delete customer
  deleteCustomer(id: number): void {
    this.customers = this.customers.filter(c => c.id !== id);
    this.filterCustomers();

    // TODO: Replace with backend DELETE /customers/{id}
  }

  // ✅ Search filter
  filterCustomers(): void {
    this.filteredCustomers = this.customers.filter(c =>
      c.fullName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
