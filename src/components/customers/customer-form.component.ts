import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.css']
})
export class CustomerFormComponent implements OnInit {
  customer: Customer = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ssn: '',
    dateOfBirth: new Date(),
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  isEditMode = false;
  isLoading = false;
  errorMessage = '';

  constructor(
    private customerService: CustomerService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.loadCustomer(parseInt(id));
    }
  }

  private loadCustomer(id: number): void {
    this.customerService.getCustomerById(id).subscribe({
      next: (customer) => {
        this.customer = customer;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load customer data';
        console.error('Error loading customer:', error);
      }
    });
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const operation = this.isEditMode 
      ? this.customerService.updateCustomer(this.customer.id, this.customer)
      : this.customerService.createCustomer(this.customer);

    operation.subscribe({
      next: () => {
        this.router.navigate(['/customers']);
      },
      error: (error) => {
        this.errorMessage = 'Failed to save customer data';
        this.isLoading = false;
        console.error('Error saving customer:', error);
      }
    });
  }

  private validateForm(): boolean {
    // TODO: Add comprehensive validation
    // - SSN format validation
    // - Phone number format validation
    // - Email format validation
    // - Age validation (must be 18+)
    return true;
  }

  getFormattedDate(date: Date): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }

  parseDate(dateString: string): Date {
    return dateString ? new Date(dateString) : new Date();
  }

  goBack(): void {
    this.router.navigate(['/customers']);
  }
}