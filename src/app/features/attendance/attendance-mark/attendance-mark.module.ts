import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceMarkComponent } from './attendance-mark.component';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
const routes: Routes = [
  { path: '', component: AttendanceMarkComponent }
];


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
     RouterModule.forChild(routes)
  ]
})
export class AttendanceMarkModule { }

