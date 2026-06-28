import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-my-courses',
  imports: [CommonModule],
  templateUrl: './my-courses.html',
  styleUrl: './my-courses.css',
})
export class MyCourses {
  enrolledCourses = [
    { name: 'Angular Basics', progress: 70 },
    { name: 'JavaScript Essentials', progress: 45 },
    { name: 'Responsive Web Design', progress: 85 },
  ];
}
