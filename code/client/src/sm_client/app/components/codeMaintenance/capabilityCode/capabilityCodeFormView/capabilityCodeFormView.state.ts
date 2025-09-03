// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CapabilityCodeFormView} from './capabilityCodeFormView.component';

  name: "app.codemaintenance.capabilitycode.capabilitycodeformview";
  url: "/capabilitycodeformview";
  component: CapabilityCodeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'capabilitycodeformview',
//   loadComponent: () => import('./capabilitycodeformview.component').then(m => m.CapabilityCodeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/capabilitycodeformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('capabilityCodeFormView')]);