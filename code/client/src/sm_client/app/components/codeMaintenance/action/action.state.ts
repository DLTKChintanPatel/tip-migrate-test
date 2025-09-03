// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Action} from './action.component';

  name: "app.codemaintenance.action";
  url: "/action";
  component: Action,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'action',
//   loadComponent: () => import('./action.component').then(m => m.Action),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/action']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('action')]);