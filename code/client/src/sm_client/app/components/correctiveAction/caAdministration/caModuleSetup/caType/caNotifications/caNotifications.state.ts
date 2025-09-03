// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeNotifications } from "./caNotifications.component";

  name: "app.catype.canotifications",
  url: "/canotifications",
  component: CaTypeNotifications
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'canotifications',
//   loadComponent: () => import('./catypenotifications.component').then(m => m.CaTypeNotifications),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/canotifications']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeNotifications')]);