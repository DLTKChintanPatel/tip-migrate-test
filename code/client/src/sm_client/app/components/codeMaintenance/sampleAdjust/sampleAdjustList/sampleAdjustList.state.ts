// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SampleAdjustList} from './sampleAdjustList.component';

  name: "app.codemaintenance.sampleadjust.sampleadjustlist";
  url: "/sampleadjustlist";
  component: SampleAdjustList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sampleadjustlist',
//   loadComponent: () => import('./sampleadjustlist.component').then(m => m.SampleAdjustList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sampleadjustlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampleAdjustList')]);