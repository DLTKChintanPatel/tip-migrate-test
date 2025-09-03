// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {
    GlobalProductParametersCommentComponent
} from "./globalProductParametersComment/globalProductParametersComment.component";
import {GlobalProductParametersComponent} from "./globalProductParameters.component";

    name: "app.accesscontrol.globalproductparameters";
    url: "/globalproductparameters";
    component: GlobalProductParametersComponent,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'globalproductparameters',
//   loadComponent: () => import('./globalproductparameters.component').then(m => m.GlobalProductParametersComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/globalproductparameters']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('globalProductParameters')]);