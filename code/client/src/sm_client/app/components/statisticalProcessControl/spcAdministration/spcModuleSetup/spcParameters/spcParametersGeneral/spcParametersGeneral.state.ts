// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SpcParametersGeneral} from './spcParametersGeneral.component';

    name: "app.statisticalprocesscontrol.spcparameters.spcparametersgeneral",
    url: "/spcparametersgeneral",
    component: SpcParametersGeneral
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'spcparametersgeneral',
//   loadComponent: () => import('./spcparametersgeneral.component').then(m => m.SpcParametersGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/spcparametersgeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('spcParametersGeneral')]);