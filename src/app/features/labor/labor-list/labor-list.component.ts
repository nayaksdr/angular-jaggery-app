import { Component, OnInit } from '@angular/core';
import { Labor } from '../../../core/models/labor.model';
import { Router } from '@angular/router';
import { LaborService } from '../../../core/services/Labor/labor.service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-labor-list',
  standalone: false,
  templateUrl: './labor-list.component.html',
  styleUrl: './labor-list.component.scss'
})
export class LaborListComponent implements OnInit {
  labors: Labor[] = [];
  constructor(private service: LaborService) {}

  ngOnInit() {
    this.service.getAll().subscribe(data => this.labors = data);
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.ngOnInit());
  }
}
