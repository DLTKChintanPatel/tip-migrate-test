// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByInspection} from './riPriorityByInspection.component';

  name: "app.riprioritybyinspection",
  url: "/riprioritybyinspection",
  component: RiPriorityByInspection;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybyinspection',
//   loadComponent: () => import('./riprioritybyinspection.component').then(m => m.RiPriorityByInspection),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybyinspection']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByInspection')]);