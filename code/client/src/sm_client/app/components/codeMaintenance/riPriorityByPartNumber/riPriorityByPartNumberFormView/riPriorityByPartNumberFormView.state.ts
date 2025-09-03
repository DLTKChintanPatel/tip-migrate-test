// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByPartNumberFormView} from './riPriorityByPartNumberFormView.component';

  name: "app.riprioritybypartnumber.riprioritybypartnumberformview",
  url: "/riprioritybypartnumberformview",
  component: RiPriorityByPartNumberFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybypartnumberformview',
//   loadComponent: () => import('./riprioritybypartnumberformview.component').then(m => m.RiPriorityByPartNumberFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybypartnumberformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByPartNumberFormView')]);