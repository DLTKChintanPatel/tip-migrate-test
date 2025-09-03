// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FmeProcessReportTypeIntroduction} from './fmeProcessReportTypeIntroduction.component';

  name: "app.fmeprocessreporttype.fmeprocessreporttypeintroduction",
  url: "/fmeprocessreporttypeintroduction",
  component: FmeProcessReportTypeIntroduction
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeprocessreporttypeintroduction',
//   loadComponent: () => import('./fmeprocessreporttypeintroduction.component').then(m => m.FmeProcessReportTypeIntroduction),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeprocessreporttypeintroduction']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeProcessReportTypeIntroduction')]);