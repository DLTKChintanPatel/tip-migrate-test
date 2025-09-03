// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ConsumableItemQuery} from './consumableItemQuery.component';

  name: "app.consumableitem.consumableitemquery";
  url: "/consumableitemquery";
  component: ConsumableItemQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'consumableitemquery',
//   loadComponent: () => import('./consumableitemquery.component').then(m => m.ConsumableItemQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/consumableitemquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('consumableItemQuery')]);