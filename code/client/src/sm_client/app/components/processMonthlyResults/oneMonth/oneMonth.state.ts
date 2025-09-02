// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {OneMonth} from "./oneMonth.component";

    name: "app.processmonthlyresults.onemonth",
    url: "/onemonth",
    component: OneMonth,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'onemonth',
//   loadComponent: () => import('./onemonth.component').then(m => m.OneMonth),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/onemonth']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('OneMonth')]);