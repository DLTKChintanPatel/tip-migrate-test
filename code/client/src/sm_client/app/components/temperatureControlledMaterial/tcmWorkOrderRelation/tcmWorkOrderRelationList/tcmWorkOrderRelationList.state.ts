// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { TcmWorkOrderRelationListComponent } from "./tcmWorkOrderRelationList.component";

    name: 'app.tcmworkorderrelation.tcmworkorderrelationlist';
    url: '/tcmworkorderrelationlist';
    component: TcmWorkOrderRelationListComponent
}
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmworkorderrelationlist',
//   loadComponent: () => import('./tcmworkorderrelationlist.component').then(m => m.TcmWorkOrderRelationListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmworkorderrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tcmWorkOrderRelationList')]);