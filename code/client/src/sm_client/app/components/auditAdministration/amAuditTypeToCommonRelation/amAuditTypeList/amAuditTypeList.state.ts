// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmAuditTypeList} from './amAuditTypeList.component';

  name: "app.amaudittypetocommonrelation.amaudittypelist",
  url: "/amaudittypelist",
  component: AmAuditTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amaudittypelist',
//   loadComponent: () => import('./amaudittypelist.component').then(m => m.AmAuditTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amaudittypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amAuditTypeList')]);