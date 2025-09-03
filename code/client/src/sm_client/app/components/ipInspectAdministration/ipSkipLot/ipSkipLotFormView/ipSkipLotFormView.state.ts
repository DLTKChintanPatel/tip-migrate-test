// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpSkipLotFormView } from "../ipSkipLotFormView/ipSkipLotFormView.component";

    name: "app.ipskiplot.ipskiplotformview",
    url: "/ipskiplotformview",
    component: IpSkipLotFormView
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipskiplotformview',
//   loadComponent: () => import('./ipskiplotformview.component').then(m => m.IpSkipLotFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipskiplotformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipSkipLotFormView')]);