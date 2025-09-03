// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToCommonRelationQuery} from './processToCommonRelationQuery.component';

  name: "app.processtocommonrelation.processtocommonrelationquery";
  url: "/processtocommonrelationquery";
  component: ProcessToCommonRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processtocommonrelationquery',
//   loadComponent: () => import('./processtocommonrelationquery.component').then(m => m.ProcessToCommonRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processtocommonrelationquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('processToCommonRelationQuery')])