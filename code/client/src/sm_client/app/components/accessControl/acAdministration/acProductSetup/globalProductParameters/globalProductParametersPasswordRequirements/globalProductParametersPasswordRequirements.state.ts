// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
    GlobalProductParametersPasswordRequirementsComponent
} from "./globalProductParametersPasswordRequirements.component";

    name: "app.accesscontrol.globalproductparameters.globalproductparameterspasswordrequirements",
    url: "/globalproductparameterspasswordrequirements",
    component: GlobalProductParametersPasswordRequirementsComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'globalproductparameterspasswordrequirements',
//   loadComponent: () => import('./globalproductparameterspasswordrequirements.component').then(m => m.GlobalProductParametersPasswordRequirementsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/globalproductparameterspasswordrequirements']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('globalProductParametersPasswordRequirements')]);