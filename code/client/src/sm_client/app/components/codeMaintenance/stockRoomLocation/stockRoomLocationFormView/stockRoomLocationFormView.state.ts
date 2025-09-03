// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StockRoomLocationFormView} from './stockRoomLocationFormView.component';

  name: "app.codemaintenance.stockroomlocation.stockroomlocationformview";
  url: "/stockroomlocationformview";
  component: StockRoomLocationFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'stockroomlocationformview',
//   loadComponent: () => import('./stockroomlocationformview.component').then(m => m.StockRoomLocationFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/stockroomlocationformview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('stockRoomLocationFormView')])