import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  courses = [
    { id: 1, title: 'Angular Basics', level: 'Beginner', duration: '4 weeks', trainer: 'Riya Sharma' },
    { id: 2, title: 'JavaScript Essentials', level: 'Beginner', duration: '3 weeks', trainer: 'Aman Verma' },
    { id: 3, title: 'Responsive Web Design', level: 'Beginner', duration: '2 weeks', trainer: 'Neha Singh' },
    { id: 4, title: 'API Integration', level: 'Intermediate', duration: '3 weeks', trainer: 'Riya Sharma' },
  ];
}
