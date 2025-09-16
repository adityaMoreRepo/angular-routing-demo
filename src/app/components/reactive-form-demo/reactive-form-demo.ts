import { CommonModule, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form-demo',
  imports: [CommonModule, ReactiveFormsModule, NgIf],
  templateUrl: './reactive-form-demo.html',
  styleUrl: './reactive-form-demo.css'
})
export class ReactiveFormDemo implements OnInit{

  contactForm!: FormGroup;
  submitted = false;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {
  }

  ngOnInit(): void {
      this.initializeForm();
  }

  initializeForm() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern('[0-9]{10}')]],
      message: ['', [Validators.required, Validators.minLength(10)]],
      newsletter: [false]
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.contactForm.valid) {
      this.isSubmitting = true;

      //Simulate API call
      setTimeout(() => {
        console.log('Form submitted:', this.contactForm.value)
        alert('Form submitted successfully!');
        this.isSubmitting = false;
        this.resetForm();
      }, 2000);
    }
  }

  resetForm() {
    this.contactForm.reset();
    this.submitted = false;
  }

  //helper methods for validation display
  isFieldInvalid(fieldName: string): boolean {
    const field = this.getField(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.getField(fieldName);
    if(field && field.errors) {
      if (field.errors['required']) return 'This field is required';
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['minlength']) return `Minimum ${field.errors['minlength'].requiredLength} characters required`;
      if (field.errors['pattern']) return 'Please enter a valid phone number';
    }
    return '';
  }

  // Get form control for template
  getField(fieldName: string) {
    return this.contactForm.get(fieldName);
  }
}
