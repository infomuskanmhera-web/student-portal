import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  private fb = inject(FormBuilder);

  saved = false;

  settingsForm = this.fb.group({
    emailUpdates: [true],
    darkMode: [false],
    language: ['English'],
  });

  saveSettings(): void {
    this.saved = true;
  }
}
