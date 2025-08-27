import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent {
  form = { oldPassword: '', newPassword: '', confirm: '' };
  message = '';

  constructor(private userService: UserService) {}

  submit() {
    if (this.form.newPassword !== this.form.confirm) {
      this.message = 'New passwords do not match';
      return;
    }
    this.userService.changePassword({ oldPassword: this.form.oldPassword, newPassword: this.form.newPassword })
      .subscribe(() => this.message = 'Password changed (placeholder).');
  }
}
