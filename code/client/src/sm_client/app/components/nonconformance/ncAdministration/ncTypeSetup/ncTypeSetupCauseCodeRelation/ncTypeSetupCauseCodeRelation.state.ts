// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupCauseCodeRelation } from './ncTypeSetupCauseCodeRelation.component';

  name: "app.nctypesetup.nctypesetupcausecoderelation",
  url: "/nctypesetupcausecoderelation",
  component: NcTypeSetupCauseCodeRelation,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetupcausecoderelation',
//   loadComponent: () => import('./nctypesetupcausecoderelation.component').then(m => m.NcTypeSetupCauseCodeRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetupcausecoderelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupCauseCodeRelation')]);