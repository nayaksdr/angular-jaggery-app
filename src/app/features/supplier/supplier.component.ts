
import { Component, OnInit } from '@angular/core';

import { Supplier } from '../../core/models/supplier.model';
import { SupplierService } from '../../core/services/supplier/supplier.service';


@Component({
  selector: 'app-supplier',
   standalone: false,
  templateUrl: './supplier.component.html',
  styleUrls: ['./supplier.component.scss']
})
export class SupplierComponent implements OnInit {
  suppliers: Supplier[] = [];

  newSupplier: Supplier = {
    id: 0,
    name: '',
    phoneNumber: '',
    address: ''
  };

  constructor(private supplierService: SupplierService) {}

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.supplierService.getAll().subscribe(res => {
      this.suppliers = res;
    });
  }

  addSupplier(): void {
    this.supplierService.create(this.newSupplier).subscribe(() => {
      this.loadSuppliers();
      this.newSupplier = { id: 0, name: '', phoneNumber: '', address: '' };
    });
  }

  deleteSupplier(id: number): void {
    this.supplierService.delete(id).subscribe(() => {
      this.loadSuppliers();
    });
  }
}
