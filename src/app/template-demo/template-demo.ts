import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-demo.html',
  styleUrl: './template-demo.css'
})
export class TemplateDemoComponent {

  username: string = '';
  email: string    = '';
  password: string = '';
  role: string     = '';

  submitted: boolean = false;
  submittedData: { username: string; email: string; role: string } | null = null;

  onSubmit(): void {
    this.submitted = true;
    this.submittedData = {
      username: this.username,
      email: this.email,
      role: this.role
    };
    setTimeout(() => { this.submitted = false; }, 4000);
  }
}
