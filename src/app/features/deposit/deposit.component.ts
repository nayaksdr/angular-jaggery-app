import { Component } from '@angular/core';
import { Deposit } from '../../core/models/deposit.model';
import { DepositService } from '../../core/services/deposit/deposit.service';

@Component({
  selector: 'app-deposit',
  standalone: false,
  templateUrl: './deposit.component.html',
  styleUrl: './deposit.component.scss'
})
export class DepositComponent {
deposit: Deposit = { type: '', relatedId: 0, amount: 0, date: new Date().toISOString() };
  constructor(private service: DepositService) {}

  submit() {
    this.service.add(this.deposit).subscribe();
  }
}