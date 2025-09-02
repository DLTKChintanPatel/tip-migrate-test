// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeValidation } from "./validation.component";

  name: "app.catype.validation",
  url: "/validation",
  component: CaTypeValidation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'validation',
//   loadComponent: () => import('./catypevalidation.component').then(m => m.CaTypeValidation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/validation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeValidation')]);