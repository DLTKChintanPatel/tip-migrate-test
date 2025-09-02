// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcReportsPareto} from './ncReportsPareto.component';

  name: "app.ncreports.ncreportspareto",
  url: "/ncreportspareto",
  component: NcReportsPareto,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncreportspareto',
//   loadComponent: () => import('./ncreportspareto.component').then(m => m.NcReportsPareto),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncreportspareto']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncReportsPareto')]);