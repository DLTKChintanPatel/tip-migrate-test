// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSkipLotGeneralFormView} from './riSkipLotGeneralFormView.component';

  name: "app.riskiplotgeneral.riskiplotgeneralformview",
  url: "/riskiplotgeneralformview",
  component: RiSkipLotGeneralFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riskiplotgeneralformview',
//   loadComponent: () => import('./riskiplotgeneralformview.component').then(m => m.RiSkipLotGeneralFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riskiplotgeneralformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSkipLotGeneralFormView')]);