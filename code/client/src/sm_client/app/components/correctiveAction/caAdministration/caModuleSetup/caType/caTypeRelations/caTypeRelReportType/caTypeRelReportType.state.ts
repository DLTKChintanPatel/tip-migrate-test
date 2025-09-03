// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelReportType } from "./caTypeRelReportType.component";

  name: "app.catype.catyperelations.catyperelreporttype",
  url: "/catyperelreporttype",
  component: CaTypeRelReportType
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelreporttype',
//   loadComponent: () => import('./catyperelreporttype.component').then(m => m.CaTypeRelReportType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelreporttype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelReportType')]);