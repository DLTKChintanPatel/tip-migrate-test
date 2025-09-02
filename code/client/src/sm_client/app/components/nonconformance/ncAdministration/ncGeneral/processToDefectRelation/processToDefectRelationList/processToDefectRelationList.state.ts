// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToDefectRelationList} from './processToDefectRelationList.component';

  name: "app.processtodefectrelation.processtodefectrelationlist",
  url: "/processtodefectrelationlist",
  component: ProcessToDefectRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processtodefectrelationlist',
//   loadComponent: () => import('./processtodefectrelationlist.component').then(m => m.ProcessToDefectRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processtodefectrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('processToDefectRelationList')]);