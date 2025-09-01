// DEPRECATED: This module is no longer needed since ErrorComponent is standalone
// and loaded directly via loadComponent in app-routing.module.ts
// 
// Angular 20 Migration: This file can be removed once all references are updated
// The ErrorComponent is now loaded via: 
// loadComponent: () => import('./error.component').then(m => m.ErrorComponent)

export class ErrorModule { 
  // This module is deprecated - component is now standalone
}