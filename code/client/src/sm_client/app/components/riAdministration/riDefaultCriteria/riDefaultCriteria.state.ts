// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiDefaultCriteria} from './riDefaultCriteria.component';

  name: "app.ridefaultcriteria",
  url: "/ridefaultcriteria",
  component: RiDefaultCriteria,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ridefaultcriteria',
//   loadComponent: () => import('./ridefaultcriteria.component').then(m => m.RiDefaultCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ridefaultcriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riDefaultCriteria')]);