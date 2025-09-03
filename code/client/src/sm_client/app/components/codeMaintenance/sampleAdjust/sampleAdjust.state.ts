// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SampleAdjust} from './sampleAdjust.component';

  name: "app.codemaintenance.sampleadjust";
  url: "/sampleadjust";
  component: SampleAdjust,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sampleadjust',
//   loadComponent: () => import('./sampleadjust.component').then(m => m.SampleAdjust),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sampleadjust']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampleAdjust')]);