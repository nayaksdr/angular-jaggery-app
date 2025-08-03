import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-deposit-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './deposit-form.component.html',
  styleUrls: ['./deposit-form.component.scss']
})
export class DepositFormComponent {
  depositForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.depositForm = this.fb.group({
      type: ['', Validators.required],
      relatedId: [null, [Validators.required, Validators.min(1)]],
      amount: [null, [Validators.required, Validators.min(1)]],
      date: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  submit() {
    if (this.depositForm.valid) {
      const depositData = this.depositForm.value;
      console.log('Form Submitted:', depositData);
      alert('Deposit saved successfully!');
      this.depositForm.reset(); // optional
    } else {
      alert('Please fill out all required fields correctly.');
    }
  }
}
