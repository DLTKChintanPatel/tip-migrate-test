// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { WorkOrderTraveller } from './workOrderTraveller.component';

    name: "app.workordertraveller";
    url: "/workordertraveller";
    component: WorkOrderTraveller
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workordertraveller',
//   loadComponent: () => import('./workordertraveller.component').then(m => m.WorkOrderTraveller),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workordertraveller'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workOrderTraveller')])