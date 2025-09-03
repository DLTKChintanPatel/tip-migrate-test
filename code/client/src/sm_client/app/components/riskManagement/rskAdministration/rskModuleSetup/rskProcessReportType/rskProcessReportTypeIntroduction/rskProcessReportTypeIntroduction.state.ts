// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RskProcessReportTypeIntroduction} from './rskProcessReportTypeIntroduction.component';

  name: "app.rskprocessreporttype.rskprocessreporttypeintroduction";
  url: "/rskprocessreporttypeintroduction";
  component: RskProcessReportTypeIntroduction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskprocessreporttypeintroduction',
//   loadComponent: () => import('./rskprocessreporttypeintroduction.component').then(m => m.RskProcessReportTypeIntroduction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskprocessreporttypeintroduction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskProcessReportTypeIntroduction')]);