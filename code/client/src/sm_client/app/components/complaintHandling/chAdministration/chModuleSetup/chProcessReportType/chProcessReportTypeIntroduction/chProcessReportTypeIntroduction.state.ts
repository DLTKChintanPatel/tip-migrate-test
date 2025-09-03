// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChProcessReportTypeIntroduction} from './chProcessReportTypeIntroduction.component';

  name: "app.chprocessreporttype.chprocessreporttypeintroduction";
  url: "/chprocessreporttypeintroduction";
  component: ChProcessReportTypeIntroduction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chprocessreporttypeintroduction',
//   loadComponent: () => import('./chprocessreporttypeintroduction.component').then(m => m.ChProcessReportTypeIntroduction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chprocessreporttypeintroduction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chProcessReportTypeIntroduction')]);