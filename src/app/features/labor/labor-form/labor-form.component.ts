import { Component, OnInit } from '@angular/core';
import { Labor } from '../../../core/models/labor.model';
import { Router } from '@angular/router';
import { LaborService } from '../../../core/services/Labor/labor.service';


@Component({
  selector: 'app-labor-form',

    standalone: false,
  templateUrl: './labor-form.component.html',
  styleUrl: './labor-form.component.scss'
})
export class LaborFormComponent implements OnInit {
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
