// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ClauseToCommonCrit} from './clauseToCommonCrit.component';

  name: "app.riclausetocommonrelation",
  url: "/riclausetocommonrelation",
  component: ClauseToCommonCrit,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riclausetocommonrelation',
//   loadComponent: () => import('./clausetocommoncrit.component').then(m => m.ClauseToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riclausetocommonrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('clauseToCommonCrit')]);