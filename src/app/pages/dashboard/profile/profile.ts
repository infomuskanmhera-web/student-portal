import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  student = {
    name: 'Muskan',
    email: 'infomuskanmhera@gmail.com',
    course: 'Angular Basics',
    city: 'Delhi',
  };
}
