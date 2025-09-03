// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiClauseToCommonCriteria} from './riClauseToCommonCrit.component';

  name: "app.riclausetocommonrelation.riclausetocommoncrit",
  url: "/riclausetocommoncrit",
  component: RiClauseToCommonCriteria
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riclausetocommoncrit',
//   loadComponent: () => import('./riclausetocommoncrit.component').then(m => m.RiClauseToCommonCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riclausetocommoncrit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riClauseToCommonCrit')]);