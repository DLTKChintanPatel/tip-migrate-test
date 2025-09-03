// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupNotifications } from './ncTypeSetupNotifications.component';

  name: "app.nctypesetup.nctypesetupnotifications",
  url: "/notifications",
  component: NcTypeSetupNotifications;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'notifications',
//   loadComponent: () => import('./nctypesetupnotifications.component').then(m => m.NcTypeSetupNotifications),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/notifications']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupNotifications')]);