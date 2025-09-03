// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewDpmResultsFormView} from './viewDpmResultsFormView.component';

  name: "app.viewdpmresults.viewdpmresultsformview";
  url: "/viewdpmresultsformview";
  component: ViewDpmResultsFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewdpmresultsformview',
//   loadComponent: () => import('./viewdpmresultsformview.component').then(m => m.ViewDpmResultsFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewdpmresultsformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewDpmResultsFormView')]);