// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { ChNotificationTemplate } from "./chNotificationTemplate.component";

  name: "app.chnotificationtemplate",
  url: "/chnotificationtemplate",
  component: ChNotificationTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chnotificationtemplate',
//   loadComponent: () => import('./chnotificationtemplate.component').then(m => m.ChNotificationTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chnotificationtemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chNotificationTemplate')]);