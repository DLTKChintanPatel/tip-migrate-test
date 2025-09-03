// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupIntegrationModule } from './ncTypeSetupIntegrationModule.component';

  name: "app.nctypesetup.nctypesetupintegration.module";
  url: "/module";
  component: NcTypeSetupIntegrationModule
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'module',
//   loadComponent: () => import('./nctypesetupintegrationmodule.component').then(m => m.NcTypeSetupIntegrationModule),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/module']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupIntegrationModule')]);