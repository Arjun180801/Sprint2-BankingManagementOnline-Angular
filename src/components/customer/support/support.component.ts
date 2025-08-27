import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupportService } from '../../../services/support.service';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.css']
})
export class SupportComponent {
  form = { subject: '', message: '' };
  tickets$ = this.svc.listByUser(1);
  supportEmail = 'support@bank.example'; // TODO: from environment

  constructor(private svc: SupportService) {}

  submit() {
    if (!this.form.subject || !this.form.message) return;
    this.svc.create(1, this.form.subject, this.form.message).subscribe(_ => {
      this.form = { subject: '', message: '' };
      this.tickets$ = this.svc.listByUser(1);
    });
  }
}
