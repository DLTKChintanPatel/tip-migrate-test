// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupVoidRevReassign } from './ncTypeSetupVoidRevReassign.component';

  name: "app.nctypesetup.nctypesetupvoidrevreassign",
  url: "/voidrevreassign",
  component: NcTypeSetupVoidRevReassign
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'voidrevreassign',
//   loadComponent: () => import('./nctypesetupvoidrevreassign.component').then(m => m.NcTypeSetupVoidRevReassign),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/voidrevreassign']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupVoidRevReassign')]);