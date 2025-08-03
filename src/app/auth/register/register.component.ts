import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // ✅ Required
import { CommonModule } from '@angular/common'; // ✅ Recommended

import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true, // ✅ Must be true for standalone component
  imports: [CommonModule, FormsModule], // ✅ Import FormsModule here
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  model = {
    username: '',
    password: '',
    role: 'Admin'
  };

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.authService.register(this.model).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => alert('Registration failed')
    });
  }
}
