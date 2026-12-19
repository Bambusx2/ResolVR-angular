import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  formData = {
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  };

  successMessage = '';
  errorMessage = '';
  /** Shown to the visitor when sending fails (errorMessage is rewritten by validateForm on every check) */
  sendError = '';
  sending = false;

  /** Letters in any script, combining marks, spaces, apostrophes, hyphens and periods */
  readonly namePattern = /^[\p{L}\p{M}\s'’.-]{2,}$/u;
  readonly nameHint = 'Use letters, spaces, apostrophes, hyphens or periods (at least 2 characters).';

  // EmailJS Configurations
  emailjsServiceId = 'service_i3847vi';
  emailjsUserId = 'o7s5iV7spOem9uRin';

  /** Validate Fields */
  isValidName(): boolean {
    return this.namePattern.test(this.formData.name.trim());
  }

  isValidEmail(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formData.email);
  }

  isValidMessage(): boolean {
    return this.formData.message.length >= 10;
  }

  isServiceSelected(): boolean {
    return !!this.formData.service;
  }

  /** The fields still keeping Send from working, in the order they appear. */
  missingFields(): string[] {
    const missing: string[] = [];
    if (!this.isValidName()) missing.push('your name');
    if (!this.isValidEmail()) missing.push('a valid email');
    if (!this.isServiceSelected()) missing.push('a service');
    if (!this.isValidMessage()) missing.push('a message of 10+ characters');
    return missing;
  }

  /** "your name, a service and a message" */
  missingText(): string {
    const m = this.missingFields();
    return m.length > 1 ? m.slice(0, -1).join(', ') + ' and ' + m[m.length - 1] : (m[0] ?? '');
  }

  validateForm(): boolean {
    if (!this.isValidName()) {
      this.errorMessage = this.nameHint;
      return false;
    }

    if (!this.isValidEmail()) {
      this.errorMessage = 'Enter a valid email, like name@example.com.';
      return false;
    }

    if (!this.isServiceSelected()) {
      this.errorMessage = 'Choose the service you are interested in.';
      return false;
    }

    if (!this.isValidMessage()) {
      this.errorMessage = 'Message must be at least 10 characters long.';
      return false;
    }

    this.errorMessage = '';
    return true;
  }

  
  async submitForm(form: any) { 
    if (!this.validateForm()) {
      // Send stays focusable while incomplete: pressing it shows which fields still need attention
      form?.control?.markAllAsTouched();
      const first = [
        ['name', this.isValidName()], ['email', this.isValidEmail()],
        ['service', this.isServiceSelected()], ['message', this.isValidMessage()]
      ].find(([, ok]) => !ok)?.[0] as string | undefined;
      if (first) setTimeout(() => document.getElementById(first)?.focus());
      return;
    }
  
    this.sending = true;
    this.sendError = '';
    this.successMessage = '';

    try {
      // 1. Send notification email to ResolVR team
      await emailjs.send(this.emailjsServiceId, 'template_qc5g1ke', {
        to_email: "contact@resolvr.dev",
        from_name: this.formData.name,
        from_email: this.formData.email,
        reply_to: this.formData.email,
        company: this.formData.company || 'N/A',
        service: this.formData.service,
        message: this.formData.message
      }, this.emailjsUserId);
  
      // 2. Send auto-reply to the user
      await emailjs.send(this.emailjsServiceId, 'template_wk72a8a', {
        to_email: this.formData.email,
        to_name: this.formData.name,
        from_name: "ResolVR Team",
        from_email: "contact@resolvr.dev",
        reply_to: "contact@resolvr.dev",
        message: this.formData.message
      }, this.emailjsUserId);
  
      // console.log('✅ Both Emails Sent Successfully');
      this.successMessage = 'Your message has been sent. We’ll reply by email.';
      this.errorMessage = '';
  
      this.resetForm(form);
  
    } catch (error: unknown) {
      console.error('Error Sending Email:', error);
      this.errorMessage = 'Failed to send email. Please try again.';
      this.sendError = this.errorMessage;
      this.successMessage = '';
    } finally {
      this.sending = false;
    }
  }
  
  
  /** Reset Form */
  resetForm(form: any) {
    // console.log('Resetting Form...');
    
    // Reset form data
    this.formData = {
      name: '',
      email: '',
      company: '',
      service: '',
      message: ''
    };
  
    // Reset Angular form validation state
    if (form) {
      form.resetForm(); // Resets the form including validation state
    }
  }
  
}
