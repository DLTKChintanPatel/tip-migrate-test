// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SampleMethod} from './sampleMethod.component';

  name: "app.codemaintenance.samplemethod",
  url: "/samplemethod",
  component: SampleMethod;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'samplemethod',
//   loadComponent: () => import('./samplemethod.component').then(m => m.SampleMethod),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/samplemethod']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampleMethod')]);