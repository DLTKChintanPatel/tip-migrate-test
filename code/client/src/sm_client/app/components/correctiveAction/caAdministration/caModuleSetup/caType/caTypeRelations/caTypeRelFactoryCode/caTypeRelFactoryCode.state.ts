// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelFactoryCode } from "./caTypeRelFactoryCode.component";

  name: "app.catype.catyperelations.catyperelfactorycode",
  url: "/catyperelfactorycode",
  component: CaTypeRelFactoryCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelfactorycode',
//   loadComponent: () => import('./catyperelfactorycode.component').then(m => m.CaTypeRelFactoryCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelfactorycode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelFactoryCode')]);