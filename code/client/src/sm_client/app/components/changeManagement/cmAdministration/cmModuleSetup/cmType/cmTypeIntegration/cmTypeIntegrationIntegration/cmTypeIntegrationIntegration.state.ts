// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeIntegrationIntegrationComponent } from "./cmTypeIntegrationIntegration.component";

  name: "app.cmtype.cmtypeintegration.cmtypeintegrationintegration",
  url: "/cmtypeintegrationintegration",
  component: CmTypeIntegrationIntegrationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypeintegrationintegration',
//   loadComponent: () => import('./cmtypeintegrationintegration.component').then(m => m.CmTypeIntegrationIntegrationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypeintegrationintegration']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeIntegrationIntegration')]);