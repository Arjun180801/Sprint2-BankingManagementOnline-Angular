import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-accounts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-accounts.component.html',
  styleUrls: ['./employee-accounts.component.css']
})
export class EmployeeAccountsComponent {
  accounts = [
    { id: 101, customerName: 'John Doe', balance: 5000 },
    { id: 102, customerName: 'Jane Smith', balance: 12000 }
  ]; // 🔹 Placeholder data

  showCreateForm = false;
  newAccount = { customerName: '', balance: 0 };

  toggleCreateForm() {
    this.showCreateForm = true;
  }

  createAccount() {
    if (!this.newAccount.customerName || this.newAccount.balance < 0) {
      alert('Please fill all details correctly');
      return;
    }

    // Generate new account ID (placeholder)
    const newId = this.accounts.length > 0 ? Math.max(...this.accounts.map(a => a.id)) + 1 : 101;

    this.accounts.push({
      id: newId,
      customerName: this.newAccount.customerName,
      balance: this.newAccount.balance
    });

    alert(`✅ Account Created Successfully (ID: ${newId})`);

    // Reset form
    this.newAccount = { customerName: '', balance: 0 };
    this.showCreateForm = false;
  }

  cancelCreate() {
    this.showCreateForm = false;
    this.newAccount = { customerName: '', balance: 0 };
  }
}
