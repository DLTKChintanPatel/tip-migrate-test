import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Temperature Controlled Material Container Component
 * 
 * This component serves as a container for all Temperature Controlled Material (TCM) functionality
 * including inventory management, allocations, transactions, and related processes.
 * 
 * Migration Status: Phase 1 - Created for Angular Router navigation
 */
@Component({
  selector: 'app-temperature-controlled-material',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="temperature-controlled-material-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: []
})
export class TemperatureControlledMaterialComponent {
  
  constructor() {
    // console.log('TemperatureControlledMaterial container component initialized');
  }
}