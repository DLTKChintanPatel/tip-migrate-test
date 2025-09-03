// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiClause} from './riClause.component';

  name: "app.riclause";
  url: "/riclause";
  component: RiClause,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riclause',
//   loadComponent: () => import('./riclause.component').then(m => m.RiClause),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riclause']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riClause')]);