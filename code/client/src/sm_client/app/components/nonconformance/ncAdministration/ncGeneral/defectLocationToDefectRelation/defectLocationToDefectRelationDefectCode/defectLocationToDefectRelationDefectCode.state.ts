// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectLocationToDefectRelationDefectCode} from './defectLocationToDefectRelationDefectCode.component';

  name: "app.defectlocationtodefectrelation.defectlocationtodefectrelationdefectcode";
  url: "/defectlocationtodefectrelationdefectcode";
  component: DefectLocationToDefectRelationDefectCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defectlocationtodefectrelationdefectcode',
//   loadComponent: () => import('./defectlocationtodefectrelationdefectcode.component').then(m => m.DefectLocationToDefectRelationDefectCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defectlocationtodefectrelationdefectcode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectLocationToDefectRelationDefectCode')]);