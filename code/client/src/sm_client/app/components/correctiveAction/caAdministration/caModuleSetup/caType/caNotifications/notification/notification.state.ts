// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaNotification } from "./notification.component";

  name: "app.catype.canotifications.notification",
  url: "/notification",
  component: CaNotification
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'notification',
//   loadComponent: () => import('./canotification.component').then(m => m.CaNotification),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/notification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caNotification')]);