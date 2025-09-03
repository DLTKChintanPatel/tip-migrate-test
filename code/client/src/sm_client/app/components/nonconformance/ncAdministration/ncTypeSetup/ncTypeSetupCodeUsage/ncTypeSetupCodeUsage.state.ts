// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupCodeUsage } from './ncTypeSetupCodeUsage.component';

  name: "app.nctypesetup.nctypesetupcodeusage";
  url: "/nctypesetup/nctypesetupcodeusage";
  component: NcTypeSetupCodeUsage,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetup/nctypesetupcodeusage',
//   loadComponent: () => import('./nctypesetupcodeusage.component').then(m => m.NcTypeSetupCodeUsage),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetup/nctypesetupcodeusage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupCodeUsage')]);