// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Qualitative} from "./qualitative.component";

    name: "app.processmonthlyresults.qualitative",
    url: "/qualitative",
    component: Qualitative,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'qualitative',
//   loadComponent: () => import('./qualitative.component').then(m => m.Qualitative),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/qualitative']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('Qualitative')]);