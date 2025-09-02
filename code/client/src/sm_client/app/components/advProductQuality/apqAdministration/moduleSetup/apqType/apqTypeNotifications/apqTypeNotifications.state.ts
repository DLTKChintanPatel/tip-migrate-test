// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApqTypeNotifications} from './apqTypeNotifications.component';

  name: "app.apqtype.apqtypenotifications",
  url: "/apqtypenotifications",
  component: ApqTypeNotifications,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtypenotifications',
//   loadComponent: () => import('./apqtypenotifications.component').then(m => m.ApqTypeNotifications),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtypenotifications']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeNotifications')]);