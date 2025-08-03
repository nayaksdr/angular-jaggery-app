import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// ✅ Do NOT import these in declarations
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';

@NgModule({
  // ❌ REMOVE declarations
  // declarations: [RegisterComponent, LoginComponent],
  imports: [
    CommonModule,
    FormsModule,
    RegisterComponent, // ✅ standalone component imported
    LoginComponent      // ✅ standalone component imported
  ]
})
export class AuthModule {}
