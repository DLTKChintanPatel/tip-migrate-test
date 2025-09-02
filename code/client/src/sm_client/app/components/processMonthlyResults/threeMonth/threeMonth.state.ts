// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ThreeMonth} from "./threeMonth.component";

    name: "app.processmonthlyresults.threemonth",
    url: "/threemonth",
    component: ThreeMonth,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'threemonth',
//   loadComponent: () => import('./threemonth.component').then(m => m.ThreeMonth),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/threemonth']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ThreeMonth')]);