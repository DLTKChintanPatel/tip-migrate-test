// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {GlobalProductParametersHistoryComponent} from './globalProductParametersHistory.component';

    name: "app.accesscontrol.globalproductparameters.globalproductparametershistory",
    url: "/globalproductparametershistory",
    component: GlobalProductParametersHistoryComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'globalproductparametershistory',
//   loadComponent: () => import('./globalproductparametershistory.component').then(m => m.GlobalProductParametersHistoryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/globalproductparametershistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('globalProductParametersHistory')]);