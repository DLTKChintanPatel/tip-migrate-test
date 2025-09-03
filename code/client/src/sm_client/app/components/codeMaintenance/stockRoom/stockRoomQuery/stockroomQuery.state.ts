// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StockroomQuery} from './stockroomQuery.component';

  name: "app.codemaintenance.stockroom.stockroomquery";
  url: "/stockroomquery";
  component: StockroomQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'stockroomquery',
//   loadComponent: () => import('./stockroomquery.component').then(m => m.StockroomQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/stockroomquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('stockroomQuery')]);