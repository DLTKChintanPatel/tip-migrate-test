// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {WorkOrderTypeList} from "./workOrderTypeList.component";

    name: "app.codemaintenance.workordertype.workordertypelist";
    url: "/workordertypelist";
    component: WorkOrderTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workordertypelist',
//   loadComponent: () => import('./workordertypelist.component').then(m => m.WorkOrderTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workordertypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workOrderTypeList')]);