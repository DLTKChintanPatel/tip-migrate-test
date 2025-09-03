// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelDefectLocation } from "./caTypeRelDefectLocation.component";

  name: "app.catype.catyperelations.catypereldefectlocation",
  url: "/catypereldefectlocation",
  component: CaTypeRelDefectLocation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catypereldefectlocation',
//   loadComponent: () => import('./catypereldefectlocation.component').then(m => m.CaTypeRelDefectLocation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catypereldefectlocation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelDefectLocation')]);