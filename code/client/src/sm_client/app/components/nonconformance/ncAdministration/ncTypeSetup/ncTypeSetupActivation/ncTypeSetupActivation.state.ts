// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupActivation } from './ncTypeSetupActivation.component';

  name: "app.nctypesetup.nctypesetupactivation",
  url: "/nctypesetup/nctypesetupactivation",
  component: NcTypeSetupActivation;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetup/nctypesetupactivation',
//   loadComponent: () => import('./nctypesetupactivation.component').then(m => m.NcTypeSetupActivation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetup/nctypesetupactivation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupActivation')]);