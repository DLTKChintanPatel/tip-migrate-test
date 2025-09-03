// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Integration} from './integration.component';

  name: "app.riparameters.integration";
  url: '/integration';
  component: Integration
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'integration',
//   loadComponent: () => import('./integration.component').then(m => m.Integration),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/integration']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('integration')]);