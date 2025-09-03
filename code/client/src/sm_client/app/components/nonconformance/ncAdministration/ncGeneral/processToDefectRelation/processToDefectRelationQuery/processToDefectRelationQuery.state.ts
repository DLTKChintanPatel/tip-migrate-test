// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToDefectRelationQuery} from './processToDefectRelationQuery.component';

  name: "app.processtodefectrelation.processtodefectrelationquery";
  url: "/processtodefectrelationquery";
  component: ProcessToDefectRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processtodefectrelationquery',
//   loadComponent: () => import('./processtodefectrelationquery.component').then(m => m.ProcessToDefectRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processtodefectrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('processToDefectRelationQuery')]);