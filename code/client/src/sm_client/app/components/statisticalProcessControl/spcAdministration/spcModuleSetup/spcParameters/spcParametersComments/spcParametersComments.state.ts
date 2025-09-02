// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SpcParametersComments} from './spcParametersComments.component';

    name: "app.statisticalprocesscontrol.spcparameters.spcparameterscomments",
    url: "/spcparameterscomments",
    component: SpcParametersComments
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'spcparameterscomments',
//   loadComponent: () => import('./spcparameterscomments.component').then(m => m.SpcParametersComments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/spcparameterscomments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('spcParametersComments')]);