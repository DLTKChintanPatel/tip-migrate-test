// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {WorkShift} from "./workShift.component";

    name: "app.codemaintenance.workshift",
    url: "/workshift",
    component: WorkShift,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workshift',
//   loadComponent: () => import('./workshift.component').then(m => m.WorkShift),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workshift']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkShift')]);