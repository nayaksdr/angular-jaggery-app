
import { Component, OnInit } from '@angular/core'; // ✅ Import OnInit
import { Attendance } from '../../core/models/attendance.model';
import { AttendanceService } from '../../core/services/attendance/attendance.service';

@Component({
  selector: 'app-attendance',
  standalone: false,
    
  templateUrl: './attendance.component.html',
  styleUrl: './attendance.component.scss'
})
export class AttendanceComponent implements OnInit {
   form: Attendance = {
    laborId: 0,
    date: new Date().toISOString(),
    status: true
  };

  constructor(private service: AttendanceService) {}

  // ✅ Add this method to fix the error
  ngOnInit(): void {
    // Any init logic goes here (optional)
  }

  submit(): void {
    this.service.mark(this.form).subscribe();
  }
}
  