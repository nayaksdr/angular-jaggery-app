import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { LaborComponent } from './labor.component';


const routes: Routes = [
  { path: '', component: LaborComponent }
];

@NgModule({
  declarations: [
    LaborComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class LaborModule { }
