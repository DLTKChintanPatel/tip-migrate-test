// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupDispCodeRelation } from './ncTypeSetupDispCodeRelation.component';

  name: "app.nctypesetup.nctypesetupdispcoderelation",
  url: "/nctypesetupdispcoderelation",
  component: NcTypeSetupDispCodeRelation,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetupdispcoderelation',
//   loadComponent: () => import('./nctypesetupdispcoderelation.component').then(m => m.NcTypeSetupDispCodeRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetupdispcoderelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupDispCodeRelation')]);