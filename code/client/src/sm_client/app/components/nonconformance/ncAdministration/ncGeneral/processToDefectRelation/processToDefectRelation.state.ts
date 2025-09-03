// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToDefectRelation} from './processToDefectRelation.component';

  name: "app.processtodefectrelation";
  url: "/processtodefectrelation";
  component: ProcessToDefectRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processtodefectrelation',
//   loadComponent: () => import('./processtodefectrelation.component').then(m => m.ProcessToDefectRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processtodefectrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('processToDefectRelation')]);