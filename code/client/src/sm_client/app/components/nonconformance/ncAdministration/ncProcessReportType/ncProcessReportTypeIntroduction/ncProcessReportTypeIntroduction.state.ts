// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcProcessReportTypeIntroduction} from './ncProcessReportTypeIntroduction.component';

  name: "app.ncprocessreporttype.ncprocessreporttypeintroduction",
  url: "/ncprocessreporttypeintroduction",
  component: NcProcessReportTypeIntroduction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'ncprocessreporttypeintroduction',
//   loadComponent: () => import('./ncprocessreporttypeintroduction.component').then(m => m.NcProcessReportTypeIntroduction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncprocessreporttypeintroduction'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('ncProcessReportTypeIntroduction')])