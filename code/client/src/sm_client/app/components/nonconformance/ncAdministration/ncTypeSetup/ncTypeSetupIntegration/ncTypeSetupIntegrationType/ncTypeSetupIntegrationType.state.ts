// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupIntegrationType } from './ncTypeSetupIntegrationType.component';

  name: "app.nctypesetup.nctypesetupintegration.type",
  url: "/type",
  component: NcTypeSetupIntegrationType
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'type',
//   loadComponent: () => import('./nctypesetupintegrationtype.component').then(m => m.NcTypeSetupIntegrationType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/type']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupIntegrationType')]);