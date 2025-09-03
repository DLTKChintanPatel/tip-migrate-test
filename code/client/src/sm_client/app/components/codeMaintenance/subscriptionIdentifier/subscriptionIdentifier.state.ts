// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SubscriptionIdentifier} from './subscriptionIdentifier.component';

  name: "app.codemaintenance.subscriptionidentifier",
  url: "/subscriptionidentifier",
  component: SubscriptionIdentifier,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'subscriptionidentifier',
//   loadComponent: () => import('./subscriptionidentifier.component').then(m => m.SubscriptionIdentifier),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/subscriptionidentifier']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('subscriptionIdentifier')]);