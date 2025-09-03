// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SubscriptionIdentifierFormView } from './subscriptionIdentifierFormView.component';

  name: "app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview",
  url: "/subscriptionidentifierformview",
  component: SubscriptionIdentifierFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'subscriptionidentifierformview',
//   loadComponent: () => import('./subscriptionidentifierformview.component').then(m => m.SubscriptionIdentifierFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/subscriptionidentifierformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('subscriptionIdentifierFormView')]);