// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupCaTypeRelation } from './ncTypeSetupCaTypeRelation.component';

  name: "app.nctypesetup.nctypesetupcatyperelation",
  url: "/catyperelation",
  component: NcTypeSetupCaTypeRelation,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelation',
//   loadComponent: () => import('./nctypesetupcatyperelation.component').then(m => m.NcTypeSetupCaTypeRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupCaTypeRelation')]);