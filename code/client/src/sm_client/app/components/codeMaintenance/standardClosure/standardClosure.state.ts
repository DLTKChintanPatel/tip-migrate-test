// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StandardClosure} from './standardClosure.component';

  name: "app.codemaintenance.standardclosure",
  url: "/standardclosure",
  component: StandardClosure;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'standardclosure',
//   loadComponent: () => import('./standardclosure.component').then(m => m.StandardClosure),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/standardclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('standardClosure')]);