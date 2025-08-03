import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { PaymentComponent } from './payment.component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: PaymentComponent }
];

@NgModule({
  declarations: [
    PaymentComponent
  ],
  imports: [
    CommonModule,
     FormsModule,
    
    RouterModule.forChild(routes)
  ]
})
export class PaymentModule { }
