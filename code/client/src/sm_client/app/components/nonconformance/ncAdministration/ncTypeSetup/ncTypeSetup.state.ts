// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetup } from './ncTypeSetup.component';

  name: "app.nctypesetup",
  url: "/nctypesetup",
  component: NcTypeSetup;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypesetup',
//   loadComponent: () => import('./nctypesetup.component').then(m => m.NcTypeSetup),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypesetup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetup')]);