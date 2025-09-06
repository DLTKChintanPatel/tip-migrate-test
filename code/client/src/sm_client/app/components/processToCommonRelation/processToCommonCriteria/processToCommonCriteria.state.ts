// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToCommonCriteria} from './processToCommonCriteria.component';

  name: "app.processtocommonrelation.processtocommoncriteria",
  url: "/processtocommoncriteria",
  component: ProcessToCommonCriteria
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processtocommoncriteria',
//   loadComponent: () => import('./processtocommoncriteria.component').then(m => m.ProcessToCommonCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processtocommoncriteria'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('processToCommonCriteria')])