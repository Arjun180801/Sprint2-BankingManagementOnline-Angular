import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BeneficiaryService } from '../../../services/beneficiary.service';
import { Beneficiary } from '../../../models/beneficiary.model';

@Component({
  selector: 'app-beneficiaries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './beneficiaries.component.html',
  styleUrls: ['./beneficiaries.component.css']
})
export class BeneficiariesComponent implements OnInit {
  list: Beneficiary[] = [];
  form = { nickname: '', accountNumber: '', ifsc: '', bankName: '', branch: '' };
  editingId: number | null = null;

  constructor(private svc: BeneficiaryService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.svc.listByUser(1).subscribe(list => this.list = list);
  }

  save() {
    if (this.editingId) {
      this.svc.update(this.editingId, this.form).subscribe(() => { this.editingId = null; this.form = { nickname:'', accountNumber:'', ifsc:'', bankName:'', branch:'' }; this.reload(); });
    } else {
      this.svc.add(1, this.form).subscribe(() => { this.form = { nickname:'', accountNumber:'', ifsc:'', bankName:'', branch:'' }; this.reload(); });
    }
  }

  edit(b: Beneficiary) {
    this.editingId = b.id;
    this.form = { nickname: b.nickname, accountNumber: b.accountNumber, ifsc: b.ifsc, bankName: b.bankName || '', branch: b.branch || '' };
  }

  remove(id: number) {
    this.svc.remove(id).subscribe(() => this.reload());
  }

  cancel() {
    this.editingId = null;
    this.form = { nickname:'', accountNumber:'', ifsc:'', bankName:'', branch:'' };
  }
}
