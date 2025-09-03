// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelProcessCode } from "./caTypeRelProcessCode.component";

  name: "app.catype.catyperelations.catyperelprocesscode";
  url: "/catyperelprocesscode";
  component: CaTypeRelProcessCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelprocesscode',
//   loadComponent: () => import('./catyperelprocesscode.component').then(m => m.CaTypeRelProcessCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelprocesscode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelProcessCode')]);