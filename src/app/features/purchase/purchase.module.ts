import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { PurchaseComponent } from './purchase.component';


const routes: Routes = [
  { path: '', component: PurchaseComponent }
];

@NgModule({
  declarations: [
    PurchaseComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class PurchaseModule { }
