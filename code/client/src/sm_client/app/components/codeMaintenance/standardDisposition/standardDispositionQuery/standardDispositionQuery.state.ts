// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {StandardDispositionQuery} from './standardDispositionQuery.component';

  name: "app.codemaintenance.standarddisposition.standarddispositionquery",
  url: "/standarddispositionquery",
  component: StandardDispositionQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'standarddispositionquery',
//   loadComponent: () => import('./standarddispositionquery.component').then(m => m.StandardDispositionQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/standarddispositionquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('standardDispositionQuery')])