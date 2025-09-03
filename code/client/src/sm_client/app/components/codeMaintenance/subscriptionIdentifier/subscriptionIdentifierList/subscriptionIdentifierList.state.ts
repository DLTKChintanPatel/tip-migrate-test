// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SubscriptionIdentifierList } from './subscriptionIdentifierList.component';

  name: "app.codemaintenance.subscriptionidentifier.subscriptionidentifierlist",
  url: "/subscriptionidentifierlist",
  component: SubscriptionIdentifierList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'subscriptionidentifierlist',
//   loadComponent: () => import('./subscriptionidentifierlist.component').then(m => m.SubscriptionIdentifierList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/subscriptionidentifierlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('subscriptionIdentifierList')]);