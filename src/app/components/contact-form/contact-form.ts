import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css'
})
export class ContactForm {
  // Form data model
  contact = {
    name: '',
    email: '',
    phone: '',
    message: '',
    newsletter: false
  };

  // Form state
  submitted = false;
  isSubmitting = false;

  onSubmit(contactForm: any) {
    this.submitted = true;
    
    if (contactForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', this.contact);
        alert('Form submitted successfully!');
        this.isSubmitting = false;
        this.resetForm(contactForm);
      }, 2000);
    } else {
      alert('Please fix the errors and try again.');
    }
  }

  resetForm(contactForm: any) {
    this.contact = {
      name: '',
      email: '',
      phone: '',
      message: '',
      newsletter: false
    };
    this.submitted = false;
    contactForm.resetForm();
  }

  // Helper methods for validation display
  isFieldInvalid(field: any): boolean {
    return field.invalid && (field.dirty || field.touched || this.submitted);
  }

  getFieldError(field: any): string {
    if (field.errors) {
      if (field.errors['required']) return 'This field is required';
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['minlength']) return `Minimum ${field.errors['minlength'].requiredLength} characters required`;
      if (field.errors['pattern']) return 'Please enter a valid phone number';  
    }
    return '';
  }
}