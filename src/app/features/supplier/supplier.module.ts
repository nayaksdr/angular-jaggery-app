import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SupplierComponent } from './supplier.component';

@NgModule({
  declarations: [SupplierComponent], // ✅ Only here
  imports: [CommonModule, FormsModule],
  exports: [SupplierComponent] // Optional
})
export class SupplierModule {}
