
import { Component, OnInit } from '@angular/core';
import { LaborService } from '../../core/services/Labor/labor.service';
import { Labor } from '../../core/models/labor.model';
import { Router } from '@angular/router';


@Component({
  selector: 'app-labor',
  standalone: false,
  templateUrl: './labor.component.html',
  styleUrl: './labor.component.scss'
})
export class LaborComponent implements OnInit {
  labor: Labor = {  id: 0,name: '', contact: '', wagePerDay: 0 };

  constructor(private service: LaborService, private router: Router) {}

  // ✅ Required method for OnInit interface
  ngOnInit(): void {
    // Optional: initialization logic here
  }

  save() {
    this.service.create(this.labor).subscribe(() => this.router.navigate(['/labors']));
  }
}
