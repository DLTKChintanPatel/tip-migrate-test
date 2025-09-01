#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Manual fixes for specific known issues
const fileFixes = {
    'src/sm_client/app/app-shell/app-shell.component.ts': `import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * App Shell Component - Main application container
 * Replaces the UI-Router abstract app state functionality
 * 
 * Migration Status: Phase 1 - Foundation
 */
@Component({
  selector: 'app-shell',
  template: \`
    <div class="app-shell">
      <!-- Main application layout -->
      <!-- This will contain the navigation, header, etc. -->
      
      <!-- Router outlet for child routes -->
      <router-outlet></router-outlet>
      
      <!-- Migration Note: This replaces <ui-view></ui-view> -->
    </div>
  \`,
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

}`,

    'src/sm_client/app/app-state/app-state.component.ts': `import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-state',
    templateUrl: './app-state.html',
    standalone: true,
    imports: [RouterOutlet, RouterModule]
})
export class AppStateComponent {

    constructor() {}
}`,

    'src/sm_client/app/app-state/app.state.ts': `// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app -> /app (root application state)

import { Route } from '@angular/router';
import { AppStateComponent } from "./app-state.component";

export const appRoute: Route = {
    path: "app",
    component: AppStateComponent,
    children: [] // Root route with child routes
};

export const appState = appRoute;

// Migration completed: Converted from UI-Router state to Angular Router Route
// Note: abstract: true converted to parent route with children array
// This is the root application route`
};

console.log('Applying manual fixes to problematic files...');

let fixedFiles = 0;
let totalChanges = 0;

Object.keys(fileFixes).forEach(relativePath => {
    const fullPath = path.resolve(relativePath);
    if (fs.existsSync(fullPath)) {
        try {
            console.log(`Fixing: ${relativePath}`);
            fs.writeFileSync(fullPath, fileFixes[relativePath], 'utf8');
            fixedFiles++;
            totalChanges++;
        } catch (error) {
            console.error(`Error fixing ${fullPath}:`, error.message);
        }
    } else {
        console.log(`File not found: ${relativePath}`);
    }
});

console.log(`\nApplied manual fixes to ${fixedFiles} files`);

// Check error count
console.log('Running TypeScript check...');
try {
    const result = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | wc -l', { encoding: 'utf8' });
    console.log(`Current error count: ${result.trim()}`);
    
    // Check current top error types
    console.log('\nTop remaining error types:');
    const errorTypes = execSync('npx tsc --noEmit --skipLibCheck 2>&1 | grep -o "error TS[0-9]*: .*" | sort | uniq -c | sort -nr | head -5', { encoding: 'utf8' });
    console.log(errorTypes);
} catch (error) {
    console.error('Error running TypeScript check:', error.message);
}