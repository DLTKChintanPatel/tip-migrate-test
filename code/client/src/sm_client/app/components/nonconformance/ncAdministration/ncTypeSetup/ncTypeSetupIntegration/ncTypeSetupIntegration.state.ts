// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupIntegration } from './ncTypeSetupIntegration.component';

  name: "app.nctypesetup.nctypesetupintegration",
  url: "/nctypesetup/nctypesetupintegration",
  component: NcTypeSetupIntegration,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetup/nctypesetupintegration',
//   loadComponent: () => import('./nctypesetupintegration.component').then(m => m.NcTypeSetupIntegration),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetup/nctypesetupintegration']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupIntegration')]);