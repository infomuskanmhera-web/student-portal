import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  trainers = [
    { name: 'Riya Sharma', role: 'Angular Trainer', experience: '5+ Years', email: 'riya@portal.com' },
    { name: 'Aman Verma', role: 'JavaScript Trainer', experience: '4+ Years', email: 'aman@portal.com' },
    { name: 'Neha Singh', role: 'UI Trainer', experience: '6+ Years', email: 'neha@portal.com' },
    { name: 'Karan Mehta', role: 'Forms Trainer', experience: '3+ Years', email: 'karan@portal.com' },
  ];

  constructor(private http: HttpClient) {
    this.loadTrainers();
  }

  loadTrainers(): void {
    this.http.get<ApiUser[]>('https://jsonplaceholder.typicode.com/users').subscribe({
      next: (users) => {
        this.trainers = this.trainers.map((trainer, index) => ({
          ...trainer,
          experience: users[index]?.company.name || trainer.experience,
          email: users[index]?.email || trainer.email,
        }));
      },
      error: () => {},
    });
  }

  features = [
    {
      title: 'Organized Learning',
      text: 'Students can explore courses, open details and understand each topic step by step.',
    },
    {
      title: 'Connected Features',
      text: 'Courses, blogs, forms and dashboard pages work together like a real student portal.',
    },
    {
      title: 'Student Friendly',
      text: 'The layout is simple, responsive and easy to use on laptop, tablet and mobile screens.',
    },
  ];

  values = ['Clean design', 'Useful features', 'Responsive pages', 'Organized content'];
}
