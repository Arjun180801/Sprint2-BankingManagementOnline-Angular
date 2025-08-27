import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatementService } from '../../../services/statement.service';
import { Statement } from '../../../models/statement.model';

@Component({
  selector: 'app-statements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statements.component.html',
  styleUrls: ['./statements.component.css']
})
export class StatementsComponent implements OnInit {
  items: Statement[] = [];
  loading = true;

  constructor(private svc: StatementService) {}

  ngOnInit(): void {
    this.svc.listByUser(1).subscribe(list => { this.items = list; this.loading = false; });
  }

  download(s: Statement) {
    this.svc.download(s.userId, s.month, s.year).subscribe(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `statement_${s.year}_${s.month}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}
