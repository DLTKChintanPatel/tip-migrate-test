// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToCommonRelationQuery} from './amProcessToCommonRelationQuery.component';

  name: "app.amprocesstocommonrelation.amprocessquery";
  url: "/amprocessquery";
  component: ProcessToCommonRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amprocessquery',
//   loadComponent: () => import('./amprocesstocommonrelationquery.component').then(m => m.ProcessToCommonRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amprocessquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amProcessToCommonRelationQuery')]);