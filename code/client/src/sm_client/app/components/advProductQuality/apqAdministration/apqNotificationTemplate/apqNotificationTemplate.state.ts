// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { ApqNotificationTemplate } from "./apqNotificationTemplate.component";

  name: "app.apqnotificationtemplate",
  url: "/apqnotificationtemplate",
  component: ApqNotificationTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqnotificationtemplate',
//   loadComponent: () => import('./apqnotificationtemplate.component').then(m => m.ApqNotificationTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqnotificationtemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqNotificationTemplate')]);