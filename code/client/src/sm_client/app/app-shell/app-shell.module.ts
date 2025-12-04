// DEPRECATED: This module is no longer needed since AppShellComponent is standalone
// and routing is now handled directly in app-routing.module.ts with provideRouter
// 
// Angular 20 Migration: This file can be removed once all references are updated
// The AppShellComponent is now loaded via: 
// loadComponent: () => import('./app-shell.component').then(m => m.AppShellComponent)
// 
// All child routes have been moved to app-routing.module.ts for centralized management

export class AppShellModule { 
  // This module is deprecated - component is now standalone and routes are centralized
}