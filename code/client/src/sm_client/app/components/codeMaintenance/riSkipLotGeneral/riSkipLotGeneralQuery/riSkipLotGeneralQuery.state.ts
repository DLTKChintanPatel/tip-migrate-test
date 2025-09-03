// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSkipLotGeneralQuery} from './riSkipLotGeneralQuery.component';

  name: "app.riskiplotgeneral.riskiplotgeneralquery",
  url: "/riskiplotgeneralquery",
  component: RiSkipLotGeneralQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riskiplotgeneralquery',
//   loadComponent: () => import('./riskiplotgeneralquery.component').then(m => m.RiSkipLotGeneralQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riskiplotgeneralquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSkipLotGeneralQuery')]);