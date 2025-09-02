// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeRelProcessReportComponent } from './fmeTypeRelProcessReport.component';

  name: "app.fmetype.fmetyperelations.fmetyperelprocessreport",
  url: "/fmetyperelprocessreport",
  component: FmeTypeRelProcessReportComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetyperelprocessreport',
//   loadComponent: () => import('./fmetyperelprocessreport.component').then(m => m.FmeTypeRelProcessReportComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetyperelprocessreport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeRelProcessReport')]);