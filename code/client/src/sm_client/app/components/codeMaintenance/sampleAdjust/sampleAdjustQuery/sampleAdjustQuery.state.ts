// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SampleAdjustQuery} from './sampleAdjustQuery.component';

  name: "app.codemaintenance.sampleadjust.sampleadjustquery",
  url: "/sampleadjustquery",
  component: SampleAdjustQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sampleadjustquery',
//   loadComponent: () => import('./sampleadjustquery.component').then(m => m.SampleAdjustQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sampleadjustquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampleAdjustQuery')]);