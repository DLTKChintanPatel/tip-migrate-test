// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiParameters} from './riParameters.component';

  name: "app.riparameters";
  url: "/riparameters";
  component: RiParameters,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riparameters',
//   loadComponent: () => import('./riparameters.component').then(m => m.RiParameters),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riparameters']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riParameters')]);