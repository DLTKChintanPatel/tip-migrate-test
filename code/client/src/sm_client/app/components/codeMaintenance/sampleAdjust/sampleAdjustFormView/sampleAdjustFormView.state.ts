// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SampleAdjustFormView} from './sampleAdjustFormView.component';

  name: "app.codemaintenance.sampleadjust.sampleadjustformview";
  url: "/sampleadjustformview";
  component: SampleAdjustFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sampleadjustformview',
//   loadComponent: () => import('./sampleadjustformview.component').then(m => m.SampleAdjustFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sampleadjustformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampleAdjustFormView')]);