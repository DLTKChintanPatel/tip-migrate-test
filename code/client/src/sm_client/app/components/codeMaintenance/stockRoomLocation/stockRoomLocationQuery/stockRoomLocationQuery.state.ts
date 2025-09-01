// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StockRoomLocationQuery} from './stockRoomLocationQuery.component';

  name: "app.codemaintenance.stockroomlocation.stockroomlocationquery",
  url: "/stockroomlocationquery",
  component: StockRoomLocationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'stockroomlocationquery',
//   loadComponent: () => import('./stockroomlocationquery.component').then(m => m.StockRoomLocationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/stockroomlocationquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('stockRoomLocationQuery')])