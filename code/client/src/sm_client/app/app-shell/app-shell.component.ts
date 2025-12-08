import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * App Shell Component - Main application container
 * Replaces the UI-Router abstract app state functionality
 * 
 * Migration Status: Phase 1 - Foundation
 */
@Component({
  selector: 'app-shell',
  template: `
    <div class="app-shell">
      <!-- Main application layout -->
      <!-- This will contain the navigation, header, etc. -->
      
      <!-- Router outlet for child routes -->
      <router-outlet></router-outlet>
      
      <!-- Migration Note: This replaces <ui-view></ui-view> -->
    </div>
  `,
  styleUrls: ['./app-shell.component.scss'],
  standalone: true,
  imports: [RouterOutlet]
})
export class AppShellComponent implements OnInit {

  constructor() {
    console.log('AppShellComponent initialized - replacing UI-Router app state');
  }

  ngOnInit(): void {
    // Initialize any application-wide functionality
    // that was previously handled in UI-Router app state
  }

}// Missing CommonModule export
