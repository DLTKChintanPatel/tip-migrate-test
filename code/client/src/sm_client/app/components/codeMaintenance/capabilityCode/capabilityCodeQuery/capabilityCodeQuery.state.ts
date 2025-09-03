// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CapabilityCodeQuery} from './capabilityCodeQuery.component';

  name: "app.codemaintenance.capabilitycode.capabilitycodequery",
  url: "/capabilitycodequery",
  component: CapabilityCodeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'capabilitycodequery',
//   loadComponent: () => import('./capabilitycodequery.component').then(m => m.CapabilityCodeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/capabilitycodequery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('capabilityCodeQuery')]);