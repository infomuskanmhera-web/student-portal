import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.css',
})
export class CourseDetail {
  courses = [
    {
      id: 1,
      title: 'Angular Basics',
      level: 'Foundation',
      duration: '4 weeks',
      trainer: 'Riya Sharma',
      topic: 'Components, binding, routing and forms',
      lessons: 18,
      students: 120,
      rating: 4.8,
      syllabus: ['Angular setup', 'Components and templates', 'Data binding', 'Basic routing'],
      outcomes: ['Create Angular components', 'Use interpolation and events', 'Navigate between pages'],
      requirements: ['Basic HTML', 'Basic CSS'],
    },
    {
      id: 2,
      title: 'JavaScript Essentials',
      level: 'Foundation',
      duration: '3 weeks',
      trainer: 'Aman Verma',
      topic: 'Variables, loops, arrays and functions',
      lessons: 15,
      students: 98,
      rating: 4.7,
      syllabus: ['Variables and data types', 'Conditions and loops', 'Arrays and objects', 'Functions'],
      outcomes: ['Write simple JS logic', 'Work with arrays', 'Understand reusable functions'],
      requirements: ['Basic computer knowledge'],
    },
    {
      id: 3,
      title: 'Responsive Web Design',
      level: 'Core',
      duration: '2 weeks',
      trainer: 'Neha Singh',
      topic: 'Bootstrap grid, layout and mobile design',
      lessons: 12,
      students: 86,
      rating: 4.6,
      syllabus: ['Bootstrap grid', 'Spacing utilities', 'Responsive images', 'Mobile layout'],
      outcomes: ['Build responsive pages', 'Use Bootstrap classes', 'Fix mobile layout issues'],
      requirements: ['Basic HTML', 'Basic CSS'],
    },
    {
      id: 4,
      title: 'Data Integration',
      level: 'Intermediate',
      duration: '3 weeks',
      trainer: 'Riya Sharma',
      topic: 'Services, HttpClient, Observable and live data handling',
      lessons: 14,
      students: 75,
      rating: 4.9,
      syllabus: ['Angular services', 'HttpClient setup', 'GET and POST requests', 'Subscribe handling'],
      outcomes: ['Fetch live data', 'Create a service', 'Display response data in template'],
      requirements: ['Angular basics', 'JavaScript basics'],
    },
    {
      id: 5,
      title: 'Reactive Forms',
      level: 'Intermediate',
      duration: '2 weeks',
      trainer: 'Karan Mehta',
      topic: 'FormGroup, FormBuilder, validation and form submit',
      lessons: 10,
      students: 64,
      rating: 4.5,
      syllabus: ['ReactiveFormsModule', 'FormBuilder', 'Validation messages', 'Form reset'],
      outcomes: ['Create reactive forms', 'Add validation', 'Handle submit data'],
      requirements: ['Angular basics'],
    },
    {
      id: 6,
      title: 'Dashboard UI',
      level: 'Core',
      duration: '2 weeks',
      trainer: 'Neha Singh',
      topic: 'Nested routes, profile pages, settings and dashboard layout',
      lessons: 11,
      students: 70,
      rating: 4.6,
      syllabus: ['Dashboard layout', 'Nested routing', 'Profile cards', 'Settings form'],
      outcomes: ['Build nested pages', 'Create dashboard navigation', 'Show student data cleanly'],
      requirements: ['Basic Angular routing'],
    },
  ];

  courseId = 0;
  selectedCourse = this.courses[0];

  constructor(private route: ActivatedRoute) {
    this.courseId = Number(this.route.snapshot.paramMap.get('id'));
    this.selectedCourse = this.courses.find((course) => course.id === this.courseId) || this.courses[0];
  }
}
