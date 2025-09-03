// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ReportSetup} from './reportSetup.component';

  name: "app.riparameters.reportsetup";
  url: "/reportsetup";
  component: ReportSetup
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'reportsetup',
//   loadComponent: () => import('./reportsetup.component').then(m => m.ReportSetup),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/reportsetup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('reportSetup')]);