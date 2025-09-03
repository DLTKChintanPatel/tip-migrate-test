// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {WorkOrderType} from "./workOrderType.component";

    name: "app.codemaintenance.workordertype",
    url: "/workordertype",
    component: WorkOrderType,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workordertype',
//   loadComponent: () => import('./workordertype.component').then(m => m.WorkOrderType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workordertype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workOrderType')]);