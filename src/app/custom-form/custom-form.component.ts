import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './custom-form.component.html',
  styleUrl: './custom-form.component.css'
})
export class CustomFormComponent {

  submitted = false;
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      firstName:  ['', [Validators.required, Validators.minLength(2)]],
      lastName:   ['', [Validators.required, Validators.minLength(2)]],
      email:      ['', [Validators.required, Validators.email]],
      phone:      ['', [Validators.required, Validators.pattern('^[0-9]{10,11}$')]],
      gender:     ['', Validators.required],
      birthdate:  ['', Validators.required],
      address:    ['', [Validators.required, Validators.minLength(5)]],
      city:       ['', Validators.required],
      status:     ['', Validators.required],
      comments:   ['']
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
    } else {
      this.submitted = true;
      console.log(this.form.value);
      setTimeout(() => { this.submitted = false; }, 5000);
    }
  }

  isInvalid(name: string) {
    const control = this.form.get(name);
    return control?.touched && control?.invalid;
  }

  isValid(name: string) {
    const control = this.form.get(name);
    return control?.touched && control?.valid;
  }

  reset() {
    this.form.reset();
    this.submitted = false;
  }
}
