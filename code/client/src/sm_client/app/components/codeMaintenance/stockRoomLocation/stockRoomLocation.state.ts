// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StockRoomLocation} from './stockRoomLocation.component';

  name: "app.codemaintenance.stockroomlocation",
  url: "/stockroomlocation",
  component: StockRoomLocation;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'stockroomlocation',
//   loadComponent: () => import('./stockroomlocation.component').then(m => m.StockRoomLocation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/stockroomlocation'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('stockRoomLocation')])