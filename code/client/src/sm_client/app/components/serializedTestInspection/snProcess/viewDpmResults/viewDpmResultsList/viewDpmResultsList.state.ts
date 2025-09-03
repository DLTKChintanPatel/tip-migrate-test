// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewDpmResultsList} from './viewDpmResultsList.component';

  name: "app.viewdpmresults.viewdpmresultslist",
  url: "/viewdpmresultslist",
  component: ViewDpmResultsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewdpmresultslist',
//   loadComponent: () => import('./viewdpmresultslist.component').then(m => m.ViewDpmResultsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewdpmresultslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewDpmResultsList')]);