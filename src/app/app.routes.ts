import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Blogs } from './pages/blogs/blogs';
import { Contact } from './pages/contact/contact';
import { CourseDetail } from './pages/course-detail/course-detail';
import { Courses } from './pages/courses/courses';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home, data: { animation: 'HomePage' } },
  { path: 'about', component: About, data: { animation: 'AboutPage' } },
  { path: 'courses', component: Courses, data: { animation: 'CoursesPage' } },
  { path: 'courses/:id', component: CourseDetail, data: { animation: 'CourseDetailPage' } },
  { path: 'blogs', component: Blogs, data: { animation: 'BlogsPage' } },
  { path: 'contact', component: Contact, data: { animation: 'ContactPage' } },
  { path: '**', redirectTo: '' },
];
