// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelCategoryCode } from "./caTypeRelCategoryCode.component";

  name: "app.catype.catyperelations.catyperelcategorycode";
  url: "/catyperelcategorycode";
  component: CaTypeRelCategoryCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelcategorycode',
//   loadComponent: () => import('./catyperelcategorycode.component').then(m => m.CaTypeRelCategoryCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelcategorycode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelCategoryCode')]);