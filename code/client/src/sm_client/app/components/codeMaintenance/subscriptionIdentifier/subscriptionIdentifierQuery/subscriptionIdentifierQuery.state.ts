// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SubscriptionIdentifierQuery } from './subscriptionIdentifierQuery.component';

  name: "app.codemaintenance.subscriptionidentifier.subscriptionidentifierquery";
  url: "/subscriptionidentifierquery";
  component: SubscriptionIdentifierQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'subscriptionidentifierquery',
//   loadComponent: () => import('./subscriptionidentifierquery.component').then(m => m.SubscriptionIdentifierQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/subscriptionidentifierquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('subscriptionIdentifierQuery')]);