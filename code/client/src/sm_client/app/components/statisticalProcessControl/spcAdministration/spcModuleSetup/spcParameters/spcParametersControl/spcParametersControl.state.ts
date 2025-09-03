// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SpcParametersControl} from './spcParametersControl.component';

    name: "app.statisticalprocesscontrol.spcparameters.spcparameterscontrol",
    url: "/spcparameterscontrol",
    component: SpcParametersControl
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'spcparameterscontrol',
//   loadComponent: () => import('./spcparameterscontrol.component').then(m => m.SpcParametersControl),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/spcparameterscontrol']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('spcParametersControl')]);