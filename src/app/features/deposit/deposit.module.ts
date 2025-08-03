import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { DepositComponent } from './deposit.component';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  { path: '', component: DepositComponent }
];

@NgModule({
  declarations: [
    DepositComponent
  ],
  imports: [
    CommonModule,
     FormsModule,    
    
    RouterModule.forChild(routes)
  ]
})
export class DepositModule { }
