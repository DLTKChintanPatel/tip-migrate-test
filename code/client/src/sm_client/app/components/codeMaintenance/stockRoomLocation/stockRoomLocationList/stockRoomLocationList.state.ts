// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StockRoomLocationList} from './stockRoomLocationList.component';

  name: "app.codemaintenance.stockroomlocation.stockroomlocationlist",
  url: "/stockroomlocationlist",
  component: StockRoomLocationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'stockroomlocationlist',
//   loadComponent: () => import('./stockroomlocationlist.component').then(m => m.StockRoomLocationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/stockroomlocationlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('stockRoomLocationList')])