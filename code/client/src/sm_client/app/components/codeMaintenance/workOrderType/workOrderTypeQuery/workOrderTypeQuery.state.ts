// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {WorkOrderTypeQuery} from "./workOrderTypeQuery.component";

    name: "app.codemaintenance.workordertype.workordertypequery",
    url: "/workordertypequery",
    component: WorkOrderTypeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workordertypequery',
//   loadComponent: () => import('./workordertypequery.component').then(m => m.WorkOrderTypeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workordertypequery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workOrderTypeQuery')]);