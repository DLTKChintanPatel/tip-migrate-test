// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectLocationToDefectRelationList} from './defectLocationToDefectRelationList.component';

  name: "app.defectlocationtodefectrelation.defectlocationtodefectrelationlist",
  url: "/defectlocationtodefectrelationlist",
  component: DefectLocationToDefectRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defectlocationtodefectrelationlist',
//   loadComponent: () => import('./defectlocationtodefectrelationlist.component').then(m => m.DefectLocationToDefectRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defectlocationtodefectrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectLocationToDefectRelationList')]);