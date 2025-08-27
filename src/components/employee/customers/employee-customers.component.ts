import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-customers.component.html',
  styleUrls: ['./employee-customers.component.css']
})
export class EmployeeCustomersComponent {
  customers = [
    { id: 1, fullName: 'John Doe', email: 'john@example.com', kycStatus: 'Pending' },
    { id: 2, fullName: 'Jane Smith', email: 'jane@example.com', kycStatus: 'Verified' }
  ]; // 🔹 Placeholder data

  editingCustomer: any = null;

  editCustomer(customer: any) {
    // Make a copy so edits don't immediately overwrite original
    this.editingCustomer = { ...customer };
  }

  saveCustomer() {
    // Find and update original customer
    const index = this.customers.findIndex(c => c.id === this.editingCustomer.id);
    if (index !== -1) {
      this.customers[index] = { ...this.editingCustomer };
    }
    this.editingCustomer = null;
  }

  cancelEdit() {
    this.editingCustomer = null;
  }
}
