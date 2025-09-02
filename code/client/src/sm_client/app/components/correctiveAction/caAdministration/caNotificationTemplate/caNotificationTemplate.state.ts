// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { CaNotificationTemplate } from "./caNotificationTemplate.component";

  name: "app.canotificationtemplate",
  url: "/canotificationtemplate",
  component: CaNotificationTemplate,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'canotificationtemplate',
//   loadComponent: () => import('./canotificationtemplate.component').then(m => m.CaNotificationTemplate),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/canotificationtemplate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caNotificationTemplate')]);