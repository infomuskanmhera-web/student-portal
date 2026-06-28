import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  trainers = ['Riya Sharma - Angular Trainer', 'Aman Verma - JavaScript Trainer', 'Neha Singh - UI Trainer'];
}
