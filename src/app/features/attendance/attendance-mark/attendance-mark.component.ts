import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Attendance } from '../../../core/models/attendance.model';
import { AttendanceService } from '../../../core/services/attendance/attendance.service';

@Component({
  selector: 'app-attendance-mark',
  standalone: true, // ✅ Required for standalone component
  imports: [CommonModule, FormsModule], // ✅ Required for *ngIf, *ngFor, [(ngModel)]
  templateUrl: './attendance-mark.component.html',
  styleUrls: ['./attendance-mark.component.scss']
})
export class AttendanceMarkComponent implements OnInit {

  form: Attendance = {
    laborId: 0,
    date: new Date().toISOString().split('T')[0], // Format to YYYY-MM-DD for <input type="date">
    status: true
  };

  constructor(private service: AttendanceService) {}

  ngOnInit(): void {
    // any init logic
  }

  submit(): void {
    this.service.mark(this.form).subscribe({
      next: (res) => {
        console.log('Attendance marked successfully:', res);
      },
      error: (err) => {
        console.error('Error marking attendance:', err);
      }
    });
  }
}
