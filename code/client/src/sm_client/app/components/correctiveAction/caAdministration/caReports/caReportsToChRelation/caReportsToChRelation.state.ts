// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaReportsToChRelation} from './caReportsToChRelation.component';

  name: "app.careports.careportstochrelation";
  url: "/careportstochrelation";
  component: CaReportsToChRelation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'careportstochrelation',
//   loadComponent: () => import('./careportstochrelation.component').then(m => m.CaReportsToChRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/careportstochrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caReportsToChRelation')]);