// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupProcessReportTypeRelation } from './ncTypeSetupProcessReportTypeRelation.component';

  name: "app.nctypesetup.nctypesetupprocessreporttyperelation",
  url: "/processreporttyperelation",
  component: NcTypeSetupProcessReportTypeRelation,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'processreporttyperelation',
//   loadComponent: () => import('./nctypesetupprocessreporttyperelation.component').then(m => m.NcTypeSetupProcessReportTypeRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/processreporttyperelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupProcessReportTypeRelation')]);