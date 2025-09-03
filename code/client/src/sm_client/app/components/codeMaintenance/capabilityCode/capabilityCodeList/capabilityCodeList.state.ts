// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CapabilityCodeList} from './capabilityCodeList.component';

  name: "app.codemaintenance.capabilitycode.capabilitycodelist";
  url: "/capabilitycodelist";
  component: CapabilityCodeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'capabilitycodelist',
//   loadComponent: () => import('./capabilitycodelist.component').then(m => m.CapabilityCodeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/capabilitycodelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('capabilityCodeList')]);