// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcActionHistoryComponent } from "../../../nonconformance/ncActionHistory/ncActionHistory.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfencactionhistory',
  url:  '/sfencactionhistory',
  component: NcActionHistoryComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfencactionhistory',
//   loadComponent: () => import('./sfencactionhistory.component').then(m => m.NcActionHistoryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfencactionhistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcActionHistory')]);