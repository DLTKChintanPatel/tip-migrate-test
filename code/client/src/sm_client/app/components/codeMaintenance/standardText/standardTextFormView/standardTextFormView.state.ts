// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StandardTextFormView} from './standardTextFormView.component';

  name: "app.codemaintenance.standardtext.standardtextformview",
  url: "/standardtextformview",
  component: StandardTextFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'standardtextformview',
//   loadComponent: () => import('./standardtextformview.component').then(m => m.StandardTextFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/standardtextformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('standardTextFormView')]);