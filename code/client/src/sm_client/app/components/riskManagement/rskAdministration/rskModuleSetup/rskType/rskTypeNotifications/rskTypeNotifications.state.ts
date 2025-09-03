// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeNotificationsComponent } from "./rskTypeNotifications.component";

  name: "app.rsktype.rsktypenotifications",
  url: "/rsktypenotifications",
  component: RskTypeNotificationsComponent;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktypenotifications',
//   loadComponent: () => import('./rsktypenotifications.component').then(m => m.RskTypeNotificationsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktypenotifications']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeNotifications')]);