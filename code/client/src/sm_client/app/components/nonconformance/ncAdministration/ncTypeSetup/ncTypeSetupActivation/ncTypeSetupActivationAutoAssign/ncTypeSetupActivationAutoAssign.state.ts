// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupActivationAutoAssign } from './ncTypeSetupActivationAutoAssign.component';

  name: "app.nctypesetup.nctypesetupactivation.autoassign",
  url: "/nctypesetup/nctypesetupactivation/autoassign",
  component: NcTypeSetupActivationAutoAssign
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetup/nctypesetupactivation/autoassign',
//   loadComponent: () => import('./nctypesetupactivationautoassign.component').then(m => m.NcTypeSetupActivationAutoAssign),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetup/nctypesetupactivation/autoassign']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupActivationAutoAssign')]);