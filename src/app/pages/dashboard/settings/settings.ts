import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
  private fb = inject(FormBuilder);
  private storageKey = 'studentSettings';

  saved = false;

  settingsForm = this.fb.group({
    emailUpdates: [true],
    darkMode: [false],
    language: ['English'],
  });

  ngOnInit(): void {
    const savedSettings = localStorage.getItem(this.storageKey);

    if (savedSettings) {
      this.settingsForm.patchValue(JSON.parse(savedSettings));
    }
  }

  saveSettings(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.settingsForm.value));
    this.saved = true;
  }
}
