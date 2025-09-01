// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { DmNotificationTemplate } from "./dmNotificationTemplate.component";

  name: "app.dmnotificationtemplate",
  url: "/dmnotificationtemplate",
  component: DmNotificationTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmnotificationtemplate',
//   loadComponent: () => import('./dmnotificationtemplate.component').then(m => m.DmNotificationTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmnotificationtemplate'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmNotificationTemplate')])