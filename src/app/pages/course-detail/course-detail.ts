import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.css',
})
export class CourseDetail {
  courses = [
    { id: 1, title: 'Angular Basics', topic: 'Components, binding, routing and forms' },
    { id: 2, title: 'JavaScript Essentials', topic: 'Variables, loops, arrays and functions' },
    { id: 3, title: 'Responsive Web Design', topic: 'Bootstrap grid, layout and mobile design' },
    { id: 4, title: 'API Integration', topic: 'Services, HttpClient, Observable and subscribe' },
  ];

  courseId = 0;
  selectedCourse = this.courses[0];

  constructor(private route: ActivatedRoute) {
    this.courseId = Number(this.route.snapshot.paramMap.get('id'));
    this.selectedCourse = this.courses.find((course) => course.id === this.courseId) || this.courses[0];
  }
}
