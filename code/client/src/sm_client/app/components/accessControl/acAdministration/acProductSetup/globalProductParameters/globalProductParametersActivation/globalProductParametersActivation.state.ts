// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {GlobalProductParametersActivationComponent} from './globalProductParametersActivation.component';

    name: "app.accesscontrol.globalproductparameters.globalproductparametersactivation",
    url: "/globalproductparametersactivation",
    component: GlobalProductParametersActivationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'globalproductparametersactivation',
//   loadComponent: () => import('./globalproductparametersactivation.component').then(m => m.GlobalProductParametersActivationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/globalproductparametersactivation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('globalProductParametersActivation')]);