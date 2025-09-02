// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeRelProcessReportComponent } from './cmTypeRelProcessReport.component';

  name: "app.cmtype.cmtyperelations.cmtyperelprocessreport",
  url: "/cmtyperelprocessreport",
  component: CmTypeRelProcessReportComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtyperelprocessreport',
//   loadComponent: () => import('./cmtyperelprocessreport.component').then(m => m.CmTypeRelProcessReportComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtyperelprocessreport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeRelProcessReport')]);