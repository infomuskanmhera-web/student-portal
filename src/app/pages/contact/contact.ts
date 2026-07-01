import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private fb = inject(FormBuilder);
  private storageKey = 'contactMessages';

  submitted = false;

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submitContact(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const oldMessages = localStorage.getItem(this.storageKey);
    const messages = oldMessages ? JSON.parse(oldMessages) : [];
    const contactData = {
      ...this.contactForm.value,
      submittedAt: new Date().toLocaleString(),
    };

    messages.push(contactData);
    localStorage.setItem(this.storageKey, JSON.stringify(messages));

    this.submitted = true;
    this.contactForm.reset();
  }
}
