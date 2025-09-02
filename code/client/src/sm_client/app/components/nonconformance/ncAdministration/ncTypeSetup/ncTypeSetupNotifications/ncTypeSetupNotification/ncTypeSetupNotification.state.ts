// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupNotification } from './ncTypeSetupNotification.component';

  name: "app.nctypesetup.nctypesetupnotifications.notification",
  url: "/notification",
  component: NcTypeSetupNotification
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'notification',
//   loadComponent: () => import('./nctypesetupnotification.component').then(m => m.NcTypeSetupNotification),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/notification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupNotification')]);