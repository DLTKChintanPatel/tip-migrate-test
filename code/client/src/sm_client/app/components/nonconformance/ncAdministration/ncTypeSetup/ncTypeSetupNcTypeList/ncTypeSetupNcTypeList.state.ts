// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcTypeSetupNcTypeList } from './ncTypeSetupNcTypeList.component';

  name: "app.nctypesetup.nctypesetupnctypelist";
  url: "/nctypelist";
  component: NcTypeSetupNcTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nctypelist',
//   loadComponent: () => import('./nctypesetupnctypelist.component').then(m => m.NcTypeSetupNcTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nctypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupNcTypeList')]);