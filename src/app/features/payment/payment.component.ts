import { Component } from '@angular/core';
import { PaymentModule } from './payment.module';
import { Payment } from '../../core/models/payment.model';
import { PaymentService } from '../../core/services/payment/payment.service';

@Component({
  selector: 'app-payment',
   standalone: false,
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss']
})
export class PaymentComponent {
  payment: Payment = {
    laborId: 0,
    amount: 0,
    date: new Date().toISOString().split('T')[0]
  };

  constructor(private service: PaymentService) {}

  submit() {
    if (!this.payment.laborId || !this.payment.amount) {
      alert('Please fill in all fields');
      return;
    }

    this.service.add(this.payment).subscribe({
      next: () => {
        alert('Payment saved successfully!');
        this.payment = {
          laborId: 0,
          amount: 0,
          date: new Date().toISOString().split('T')[0]
        };
      },
      error: (err) => {
        console.error('Error saving payment:', err);
        alert('Error saving payment.');
      }
    });
  }
}
