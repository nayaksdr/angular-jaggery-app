import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth.service';

import { Router } from '@angular/router'; // ✅ Required for DI



@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss'
})
export class AuthComponent {
   model = { username: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.model).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => console.error(err)
    });
  }

}
