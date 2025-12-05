import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="not-found-container">
      <div class="not-found-content">
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist or hasn't been implemented yet.</p>
        <p>This may be a feature that's currently under development.</p>
        <div class="action-buttons">
          <button class="btn btn-primary" (click)="goHome()">
            <i class="fa fa-home"></i> Go to Dashboard
          </button>
          <button class="btn btn-secondary" (click)="goBack()">
            <i class="fa fa-arrow-left"></i> Go Back
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
      padding: 2rem;
    }
    .not-found-content {
      text-align: center;
      max-width: 600px;
    }
    .not-found-content h1 {
      color: #dc3545;
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    .not-found-content p {
      font-size: 1.1rem;
      margin-bottom: 1rem;
      color: #6c757d;
    }
    .action-buttons {
      margin-top: 2rem;
    }
    .btn {
      margin: 0 0.5rem;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 0.375rem;
      font-size: 1rem;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    .btn-primary {
      background-color: #007bff;
      color: white;
    }
    .btn-primary:hover {
      background-color: #0056b3;
    }
    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }
    .btn-secondary:hover {
      background-color: #545b62;
    }
  `],
  standalone: true,
  imports: [CommonModule]
})
export class NotFoundComponent {
  
  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/app/dashboard']);
  }

  goBack() {
    window.history.back();
  }
}