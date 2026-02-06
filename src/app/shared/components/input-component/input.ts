import { Component, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule],
  templateUrl: './input.html',
  styleUrl: './input.scss',
  standalone: true,
})
export class Input {
  type = input<'text' | 'email' | 'password'>('text');
  placeholder = input('');
  disabled = input(false);
  iconUrl = input<string | null>(null);
  control = input.required<FormControl<string>>();
  isViewPass = signal(true);

  changeViewField() {
    this.isViewPass.update((value) => !value);
  }
}
