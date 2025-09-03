// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FmeTrackingReport} from './fmeTrackingReport.component';

  name: "app.fmereports.fmetrackingreport";
  url: "/fmetrackingreport";
  component: FmeTrackingReport
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetrackingreport',
//   loadComponent: () => import('./fmetrackingreport.component').then(m => m.FmeTrackingReport),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetrackingreport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTrackingReport')]);