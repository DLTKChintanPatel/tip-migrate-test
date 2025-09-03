// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Stockroom} from './stockroom.component';

  name: "app.codemaintenance.stockroom",
  url: "/stockroom",
  component: Stockroom;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'stockroom',
//   loadComponent: () => import('./stockroom.component').then(m => m.Stockroom),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/stockroom']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('stockroom')]);