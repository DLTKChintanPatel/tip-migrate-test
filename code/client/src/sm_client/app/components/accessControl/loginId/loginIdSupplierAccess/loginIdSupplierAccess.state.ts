// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { loginIdSupplierAccessComponent } from "./loginIdSupplierAccess.component";

  name: "app.accesscontrol.loginid.loginidsupplieraccess",
  url: "/loginidsupplieraccess",
  component: loginIdSupplierAccessComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'loginidsupplieraccess',
//   loadComponent: () => import('./loginidsupplieraccess.component').then(m => m.loginIdSupplierAccessComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/loginidsupplieraccess']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('loginIdSupplierAccess')]);