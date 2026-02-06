import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Input } from '../../shared/components/input-component/input';
import { Button } from '../../shared/components/button/button';

@Component({
  selector: 'app-auth',
  imports: [Input, Button],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {
  input = new FormControl<string>('', { nonNullable: true });
  password = new FormControl<string>('', { nonNullable: true });
}
