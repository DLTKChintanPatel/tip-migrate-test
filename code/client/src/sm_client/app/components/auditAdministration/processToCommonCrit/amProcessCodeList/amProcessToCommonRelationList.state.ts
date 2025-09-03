// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToCommonRelationList} from './amProcessToCommonRelationList.component';

  name: "app.amprocesstocommonrelation.amprocesscodelist",
  url: "/amprocesscodelist",
  component: ProcessToCommonRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amprocesscodelist',
//   loadComponent: () => import('./amprocesstocommonrelationlist.component').then(m => m.ProcessToCommonRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amprocesscodelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amProcessToCommonRelationList')]);