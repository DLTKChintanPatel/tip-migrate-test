// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {MtbfReporting} from './mtbfReporting.component';

  name: "app.snreports.mtbfreporting",
  url: "/mtbfreporting",
  component: MtbfReporting
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mtbfreporting',
//   loadComponent: () => import('./mtbfreporting.component').then(m => m.MtbfReporting),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mtbfreporting'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mtbfReporting')])