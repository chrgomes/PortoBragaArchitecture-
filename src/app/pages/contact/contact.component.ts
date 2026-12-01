import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIES } from '../../data/projects';
import { STUDIO } from '../../data/studio';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly studio = STUDIO;
  protected readonly types = [...CATEGORIES, 'Not sure yet'];
  protected readonly budgets = ['Under €250k', '€250k – €750k', '€750k – €2M', 'Over €2M', 'Prefer not to say'];
  protected readonly status = signal<'idle' | 'sending' | 'sent'>('idle');

  protected readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    projectType: ['Residential'],
    budget: [''],
    message: ['', [Validators.required, Validators.minLength(20)]],
  });

  protected invalid(control: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[control];
    return c.invalid && c.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');

    // TODO: replace with a real request, e.g.
    // this.http.post('/api/enquiries', this.form.getRawValue())
    setTimeout(() => {
      this.status.set('sent');
      this.form.reset();
    }, 900);
  }
}
