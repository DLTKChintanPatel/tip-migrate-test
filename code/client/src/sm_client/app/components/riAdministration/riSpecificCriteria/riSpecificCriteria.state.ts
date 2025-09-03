// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSpecificCriteria} from './riSpecificCriteria.component';

  name: "app.rispecificcriteria",
  url: "/rispecificcriteria",
  component: RiSpecificCriteria,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rispecificcriteria',
//   loadComponent: () => import('./rispecificcriteria.component').then(m => m.RiSpecificCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rispecificcriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSpecificCriteria')]);