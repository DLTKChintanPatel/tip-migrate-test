// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMaintainLocByInspection} from './riMaintainLocByInspection.component';

  name: "app.rimaintainlocbyinspection",
  url: "/rimaintainlocbyinspection",
  component: RiMaintainLocByInspection;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintainlocbyinspection',
//   loadComponent: () => import('./rimaintainlocbyinspection.component').then(m => m.RiMaintainLocByInspection),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintainlocbyinspection']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMaintainLocByInspection')]);