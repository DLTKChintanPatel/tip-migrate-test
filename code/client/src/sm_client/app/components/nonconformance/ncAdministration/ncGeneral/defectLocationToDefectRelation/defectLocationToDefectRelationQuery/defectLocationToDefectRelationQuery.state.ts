// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectLocationToDefectRelationQuery} from './defectLocationToDefectRelationQuery.component';

  name: "app.defectlocationtodefectrelation.defectlocationtodefectrelationquery";
  url: "/defectlocationtodefectrelationquery";
  component: DefectLocationToDefectRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defectlocationtodefectrelationquery',
//   loadComponent: () => import('./defectlocationtodefectrelationquery.component').then(m => m.DefectLocationToDefectRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defectlocationtodefectrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectLocationToDefectRelationQuery')]);