import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  constructor(private http: HttpClient) {}

  login(): void {
    const username =
      (document.getElementById('username') as HTMLInputElement).value;

    const password =
      (document.getElementById('password') as HTMLInputElement).value;

    this.http.get('http://localhost:3000/', {
      responseType: 'text'
    }).subscribe({
      next: (response) => console.log(response),
      error: (error) => console.error(error)
    });
  }
}