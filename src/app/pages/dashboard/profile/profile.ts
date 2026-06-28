import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  student = {
    name: 'Muskan Sharma',
    email: 'muskan@example.com',
    course: 'Angular Basics',
    city: 'Delhi',
  };
}
