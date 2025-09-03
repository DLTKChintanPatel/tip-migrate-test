// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CharManagement} from './charManagement.component';

  name: "app.charmanagement",
  url: "/charmanagement",
  component: CharManagement;
  abstract: true;
  "params":   {
    "accessType": null,
    "module":     null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'charmanagement',
//   loadComponent: () => import('./charmanagement.component').then(m => m.CharManagement),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/charmanagement']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('charManagement')]);