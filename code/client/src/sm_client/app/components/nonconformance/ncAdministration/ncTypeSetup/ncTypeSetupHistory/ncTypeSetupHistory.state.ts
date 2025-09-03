// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupHistory } from './ncTypeSetupHistory.component';

  name: "app.nctypesetup.nctypesetuphistory",
  url: "/history",
  component: NcTypeSetupHistory
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'history',
//   loadComponent: () => import('./nctypesetuphistory.component').then(m => m.NcTypeSetupHistory),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/history']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupHistory')]);