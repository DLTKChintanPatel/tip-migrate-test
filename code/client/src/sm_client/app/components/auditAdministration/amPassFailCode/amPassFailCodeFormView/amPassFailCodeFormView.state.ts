// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmPassFailCodeFormView} from './amPassFailCodeFormView.component';

  name: "app.ampassfailcode.ampassfailcodeformview",
  url: "/ampassfailcodeformview",
  component: AmPassFailCodeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ampassfailcodeformview',
//   loadComponent: () => import('./ampassfailcodeformview.component').then(m => m.AmPassFailCodeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ampassfailcodeformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amPassFailCodeFormView')]);