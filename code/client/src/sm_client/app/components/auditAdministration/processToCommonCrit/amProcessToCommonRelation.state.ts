// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ProcessToCommonRelation} from './amProcessToCommonRelation.component';

  name: "app.amprocesstocommonrelation",
  url: "/amprocesstocommonrelation",
  component: ProcessToCommonRelation;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amprocesstocommonrelation',
//   loadComponent: () => import('./amprocesstocommonrelation.component').then(m => m.ProcessToCommonRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amprocesstocommonrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amProcessToCommonRelation')]);