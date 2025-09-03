// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StandardDispositionList} from './standardDispositionList.component';

  name: "app.codemaintenance.standarddisposition.standarddispositionlist";
  url: "/standarddispositionlist";
  component: StandardDispositionList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'standarddispositionlist',
//   loadComponent: () => import('./standarddispositionlist.component').then(m => m.StandardDispositionList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/standarddispositionlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('standardDispositionList')])