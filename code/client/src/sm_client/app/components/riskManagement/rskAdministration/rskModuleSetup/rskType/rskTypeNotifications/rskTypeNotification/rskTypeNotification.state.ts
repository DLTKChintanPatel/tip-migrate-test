// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeNotificationComponent } from "./rskTypeNotification.component";

  name: "app.rsktype.rsktypenotifications.rsktypenotification";
  url: "/rsktypenotification";
  component: RskTypeNotificationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktypenotification',
//   loadComponent: () => import('./rsktypenotification.component').then(m => m.RskTypeNotificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktypenotification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeNotification')]);