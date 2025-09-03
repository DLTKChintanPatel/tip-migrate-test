// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SpcParametersRevisionHistory} from './spcParametersRevisionHistory.component';

    name: "app.statisticalprocesscontrol.spcparameters.spcparametersrevisionhistory",
    url: "/spcparametersrevisionhistory",
    component: SpcParametersRevisionHistory
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'spcparametersrevisionhistory',
//   loadComponent: () => import('./spcparametersrevisionhistory.component').then(m => m.SpcParametersRevisionHistory),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/spcparametersrevisionhistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('spcParametersRevisionHistory')]);