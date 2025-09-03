// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StandardClosureFormView} from './standardClosureFormView.component';

  name: "app.codemaintenance.standardclosure.standardclosureformview";
  url: "/standardclosureformview";
  component: StandardClosureFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'standardclosureformview',
//   loadComponent: () => import('./standardclosureformview.component').then(m => m.StandardClosureFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/standardclosureformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('standardClosureFormView')]);