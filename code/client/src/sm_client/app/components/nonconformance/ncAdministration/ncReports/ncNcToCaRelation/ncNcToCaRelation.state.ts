// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcNcToCaRelation} from './ncNcToCaRelation.component';

  name: "app.ncreports.ncnctocarelation",
  url: "/ncnctocarelation",
  component: NcNcToCaRelation,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncnctocarelation',
//   loadComponent: () => import('./ncnctocarelation.component').then(m => m.NcNcToCaRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncnctocarelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncNcToCaRelation')]);