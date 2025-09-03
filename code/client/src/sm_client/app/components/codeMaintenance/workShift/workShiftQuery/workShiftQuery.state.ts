// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { WorkShiftQuery } from "./workShiftQuery.component";

    name: "app.codemaintenance.workshift.workshiftquery";
    url: "/workShiftQuery";
    component: WorkShiftQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workShiftQuery',
//   loadComponent: () => import('./workshiftquery.component').then(m => m.WorkShiftQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workShiftQuery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workShiftQuery')]);