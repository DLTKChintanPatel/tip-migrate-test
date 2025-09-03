// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSkipLotGeneralList} from './riSkipLotGeneralList.component';

  name: "app.riskiplotgeneral.riskiplotgenerallist";
  url: "/riskiplotgenerallist";
  component: RiSkipLotGeneralList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riskiplotgenerallist',
//   loadComponent: () => import('./riskiplotgenerallist.component').then(m => m.RiSkipLotGeneralList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riskiplotgenerallist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSkipLotGeneralList')]);