import { NgModule } from '@angular/core';
import { RouterModule, Routes, PreloadAllModules } from '@angular/router';
import { AuthGuard, AuthChildGuard } from './services/auth.guard';
import { ModuleAccessGuard } from './services/module-access.guard';

/**
 * Main Angular Router configuration
 * This will gradually replace UI-Router as modules are migrated
 * 
 * Migration Status: Phase 1 - Foundation
 * TODO: Add routes as modules are migrated from UI-Router
 */
const routes: Routes = [
  // Start with basic route structure
  { 
    path: '', 
    redirectTo: '/app', 
    pathMatch: 'full' 
  },
  
  // Error route at root level (matches UI-Router pattern)
  {
    path: 'error',
    loadChildren: () => import('./components/error/error.module').then(m => m.ErrorModule)
  },
  
  // Main app route will be the container for all feature routes
  {
    path: 'app',
    loadChildren: () => import('./app-shell/app-shell.module').then(m => m.AppShellModule),
    canActivate: [AuthGuard],
    canActivateChild: [AuthChildGuard, ModuleAccessGuard]
  },
  
  // Fallback route for unmigrated UI-Router routes
  // This will be removed once migration is complete
  {
    path: '**',
    redirectTo: '/app'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    // Use hash routing to maintain compatibility with current URL structure,
    useHash: true,
    
    // Enable router tracing for debugging during migration
    enableTracing: false, // Set to true during development
    
    // Preload strategy for lazy loaded modules
    preloadingStrategy: PreloadAllModules // Preload all modules for better performance
  })],
  exports: [],
})
export class AppRoutingModule { 
  
  constructor() {
    // console.log('Angular Router initialized - Phase 1 Foundation'); // Disabled to prevent colorette overflow
  }
}