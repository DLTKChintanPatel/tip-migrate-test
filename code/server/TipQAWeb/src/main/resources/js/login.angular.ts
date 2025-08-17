import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface Credentials {
  username: string;
  password: string;
}

interface User {
  name: string;
  roles?: string[];
}

@Component({
  selector: 'app-login',
  template: `
    <div class="container">
      <form (ngSubmit)="login()" #loginForm="ngForm">
        <div class="form-group">
          <label for="username">Username:</label>
          <input type="text" 
                 id="username" 
                 name="username" 
                 class="form-control" 
                 [(ngModel)]="credentials.username" 
                 required>
        </div>
        <div class="form-group">
          <label for="password">Password:</label>
          <input type="password" 
                 id="password" 
                 name="password" 
                 class="form-control" 
                 [(ngModel)]="credentials.password" 
                 required>
        </div>
        <button type="submit" 
                class="btn btn-primary" 
                [disabled]="!loginForm.form.valid">
          Login
        </button>
      </form>
      <div *ngIf="error" class="alert alert-danger">
        {{ error }}
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 400px;
      margin: 50px auto;
      padding: 20px;
    }
    .form-group {
      margin-bottom: 15px;
    }
    .alert {
      margin-top: 15px;
    }
  `]
})
export class LoginComponent implements OnInit {
  credentials: Credentials = { username: '', password: '' };
  error: string | null = null;
  user: User | null = null;
  authenticated = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authenticate(null, () => {});
  }

  login(): void {
    this.authenticate(this.credentials, (authenticated: boolean) => {
      if (authenticated) {
        this.router.navigate(['/']);
      } else {
        this.error = 'Invalid credentials';
      }
    });
  }

  logout(): void {
    this.http.post('/logout', {}).subscribe(() => {
      this.authenticated = false;
      this.user = null;
      this.router.navigate(['/login']);
    });
  }

  private authenticate(credentials: Credentials | null, callback: (authenticated: boolean) => void): void {
    const headers: any = {};
    
    if (credentials) {
      headers['authorization'] = 'Basic ' + btoa(credentials.username + ':' + credentials.password);
    }

    this.http.get<User>('/user', { headers }).subscribe({
      next: (data) => {
        if (data.name) {
          this.authenticated = true;
          this.user = data;
          callback(true);
        } else {
          this.authenticated = false;
          this.user = null;
          callback(false);
        }
      },
      error: () => {
        this.authenticated = false;
        this.user = null;
        callback(false);
      }
    });
  }
}