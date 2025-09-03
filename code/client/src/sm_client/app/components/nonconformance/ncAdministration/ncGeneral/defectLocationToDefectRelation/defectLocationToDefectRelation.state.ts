// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {DefectLocationToDefectRelation} from './defectLocationToDefectRelation.component';

  name: "app.defectlocationtodefectrelation",
  url: "/defectlocationtodefectrelation",
  component: DefectLocationToDefectRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'defectlocationtodefectrelation',
//   loadComponent: () => import('./defectlocationtodefectrelation.component').then(m => m.DefectLocationToDefectRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/defectlocationtodefectrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('defectLocationToDefectRelation')]);