// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMaintainLocByInspectionQuery} from './riMaintainLocByInspectionQuery.component';

  name: "app.rimaintainlocbyinspection.rimaintainlocbyinspectionquery",
  url: "/rimaintainlocbyinspectionquery",
  component: RiMaintainLocByInspectionQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintainlocbyinspectionquery',
//   loadComponent: () => import('./rimaintainlocbyinspectionquery.component').then(m => m.RiMaintainLocByInspectionQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintainlocbyinspectionquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMaintainLocByInspectionQuery')]);