// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelCauseCode } from "./caTypeRelCauseCode.component";

  name: "app.catype.catyperelations.catyperelcausecode",
  url: "/catyperelcausecode",
  component: CaTypeRelCauseCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelcausecode',
//   loadComponent: () => import('./catyperelcausecode.component').then(m => m.CaTypeRelCauseCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelcausecode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelCauseCode')]);