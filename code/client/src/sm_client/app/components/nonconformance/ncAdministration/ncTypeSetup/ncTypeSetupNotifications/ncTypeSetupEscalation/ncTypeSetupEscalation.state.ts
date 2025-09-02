// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupEscalation } from './ncTypeSetupEscalation.component';

  name: "app.nctypesetup.nctypesetupnotifications.escalation",
  url: "/escalation",
  component: NcTypeSetupEscalation,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'escalation',
//   loadComponent: () => import('./nctypesetupescalation.component').then(m => m.NcTypeSetupEscalation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/escalation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupEscalation')]);