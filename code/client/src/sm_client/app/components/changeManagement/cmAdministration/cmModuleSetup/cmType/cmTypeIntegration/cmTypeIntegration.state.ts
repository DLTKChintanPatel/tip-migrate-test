// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeIntegrationComponent } from "./cmTypeIntegration.component";

  name: "app.cmtype.cmtypeintegration";
  url: "/cmtypeintegration";
  component: CmTypeIntegrationComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypeintegration',
//   loadComponent: () => import('./cmtypeintegration.component').then(m => m.CmTypeIntegrationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypeintegration']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeIntegration')]);