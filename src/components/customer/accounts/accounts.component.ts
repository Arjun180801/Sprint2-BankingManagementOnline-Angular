import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AccountService } from '../../../services/account.service';
import { AuthService } from '../../../services/auth.service';
import { Account } from '../../../models/account.model';

@Component({
  selector: 'app-customer-accounts',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.css']
})
export class CustomerAccountsComponent implements OnInit {
  accounts: Account[] = [];
  loading = false;
  error: string | null = null;

  constructor(private accountService: AccountService, private auth: AuthService) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    if (!user) { return; }
    this.loading = true;
    // TODO (Spring Boot): GET {API}/customers/{customerId}/accounts
    // Replace mock call with HTTP request in AccountService
    this.accountService.getAccountsByCustomerId(user.id).subscribe({
      next: (data: Account[]) => { this.accounts = data; this.loading = false; },
      error: () => { this.error = 'Failed to load accounts'; this.loading = false; }
    });
  }
}
