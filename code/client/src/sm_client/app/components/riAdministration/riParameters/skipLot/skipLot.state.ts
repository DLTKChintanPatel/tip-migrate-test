// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SkipLot} from './skipLot.component';

  name: "app.riparameters.skiplot";
  url: "/skiplot";
  component: SkipLot
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'skiplot',
//   loadComponent: () => import('./skiplot.component').then(m => m.SkipLot),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/skiplot']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('skipLot')]);