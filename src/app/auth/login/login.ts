import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginData = {
    email: '',
    password: '',
  };

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    this.http.post('http://localhost:3000/login', this.loginData).subscribe({
      next: (res: any) => {
        alert('Login Successful');

        // Redirect to Home page
        this.router.navigate(['/home']);
      },

      error: (err) => {
        alert('Invalid Email or Password');
      },
    });
  }
}
