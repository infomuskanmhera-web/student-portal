import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Blog } from '../../models/blog';
import { BlogService } from '../../services/blog';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  portalName = 'Student Learning Portal';
  latestPosts: Blog[] = [
    {
      id: 1,
      title: 'course planning made easier',
      body: 'Students can check learning tracks and choose the course that matches their current goal.',
    },
    {
      id: 2,
      title: 'dashboard keeps details organized',
      body: 'Profile, enrolled courses and settings stay available in one clean dashboard area.',
    },
    {
      id: 3,
      title: 'forms help collect student requests',
      body: 'Contact and settings forms keep student communication clear and easy to manage.',
    },
  ];

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getBlogs().subscribe({
      next: (posts) => {
        this.latestPosts = posts.slice(0, 3);
      },
      error: () => {},
    });
  }

  highlights = [
    {
      title: 'Trusted Courses',
      text: 'Structured courses for Angular, JavaScript and responsive web design.',
    },
    {
      title: 'Practical Learning',
      text: 'Read helpful posts, submit forms and explore real student portal features.',
    },
    {
      title: 'Student Dashboard',
      text: 'Manage profile, enrolled courses and settings with nested dashboard pages.',
    },
  ];

  stats = [
    { value: '8+', label: 'Learning Modules' },
    { value: '4', label: 'Course Tracks' },
    { value: '100+', label: 'Blog Posts' },
    { value: '24/7', label: 'Self Learning' },
  ];

  courses = [
    {
      title: 'Angular Basics',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'JavaScript Essentials',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Responsive Web Design',
      image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=700&q=80',
    },
  ];
}
