import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Blogs } from './pages/blogs/blogs';
import { Contact } from './pages/contact/contact';
import { CourseDetail } from './pages/course-detail/course-detail';
import { Courses } from './pages/courses/courses';
import { Dashboard } from './pages/dashboard/dashboard';
import { MyCourses } from './pages/dashboard/my-courses/my-courses';
import { Profile } from './pages/dashboard/profile/profile';
import { Settings } from './pages/dashboard/settings/settings';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Home, data: { animation: 'HomePage' } },
  { path: 'about', component: About, data: { animation: 'AboutPage' } },
  { path: 'courses', component: Courses, data: { animation: 'CoursesPage' } },
  { path: 'courses/:id', component: CourseDetail, data: { animation: 'CourseDetailPage' } },
  { path: 'blogs', component: Blogs, data: { animation: 'BlogsPage' } },
  { path: 'contact', component: Contact, data: { animation: 'ContactPage' } },
  { path: 'login', component: Login, data: { animation: 'LoginPage' } },
  {
    path: 'dashboard',
    component: Dashboard,
    data: { animation: 'DashboardPage' },
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'my-courses', component: MyCourses },
      { path: 'settings', component: Settings },
    ],
  },
  { path: '**', redirectTo: '' },
];
