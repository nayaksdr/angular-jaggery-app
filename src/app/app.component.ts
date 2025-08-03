import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common'; // Required for *ngIf

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    RouterOutlet, // 👈 required for <router-outlet>
    NgIf           // 👈 required for *ngIf
  ]
})
export class AppComponent {
  title = 'Jaggery Factory Account App';
menuOpen: boolean = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  // toggleMenu() {
  //   this.menuOpen = !this.menuOpen;
  }
}
