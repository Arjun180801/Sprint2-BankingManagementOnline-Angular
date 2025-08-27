import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.credentials.username || !this.credentials.password) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      this.authService.login(this.credentials.username, this.credentials.password)
        .subscribe({
          next: (user) => {
            // Redirect based on role
            switch (user.role.name) {
              case 'ADMIN':
                this.router.navigate(['/admin/dashboard']);
                break;
              case 'EMPLOYEE':
                this.router.navigate(['/employee/dashboard']);
                break;
              case 'CUSTOMER':
                this.router.navigate(['/customer/dashboard']);
                break;
              default:
                this.router.navigate(['/']);
            }
          },
          error: (error) => {
            this.errorMessage = error.message || 'Login failed. Please try again.';
            this.isLoading = false;
          }
        });
    } catch (error: any) {
      this.errorMessage = error.message || 'Login failed. Please try again.';
      this.isLoading = false;
    }
  }
}