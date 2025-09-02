// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { TcmNotificationTemplate } from "./tcmNotificationTemplate.component";

  name: "app.tcmnotificationtemplate",
  url: "/tcmnotificationtemplate",
  component: TcmNotificationTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmnotificationtemplate',
//   loadComponent: () => import('./tcmnotificationtemplate.component').then(m => m.TcmNotificationTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmnotificationtemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcmNotificationTemplate')]);