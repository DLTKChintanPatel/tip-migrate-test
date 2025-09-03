// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ConsumableItemList} from './consumableItemList.component';

  name: "app.consumableitem.consumableitemlist",
  url: "/consumableitemlist",
  component: ConsumableItemList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'consumableitemlist',
//   loadComponent: () => import('./consumableitemlist.component').then(m => m.ConsumableItemList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/consumableitemlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('consumableItemList')]);