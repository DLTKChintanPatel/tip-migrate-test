// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmAuditTypeToCommonCrit} from './amAuditTypeToCommonCrit.component';

  name: "app.amaudittypetocommonrelation.amaudittypetocommoncrit",
  url: "/amaudittypetocommoncrit",
  component: AmAuditTypeToCommonCrit
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amaudittypetocommoncrit',
//   loadComponent: () => import('./amaudittypetocommoncrit.component').then(m => m.AmAuditTypeToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amaudittypetocommoncrit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amAuditTypeToCommonCrit')]);