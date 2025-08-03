import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Attendance } from '../../models/attendance.model';
import { Observable } from 'rxjs';

import { Labor } from '../../models/labor.model';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
private api = 'https://localhost:58165/api/LaborAttendance';
  constructor(private http: HttpClient) {}

  getAll() { return this.http.get(this.api); }
  mark(attendance: Attendance) { return this.http.post(this.api, attendance); }
}