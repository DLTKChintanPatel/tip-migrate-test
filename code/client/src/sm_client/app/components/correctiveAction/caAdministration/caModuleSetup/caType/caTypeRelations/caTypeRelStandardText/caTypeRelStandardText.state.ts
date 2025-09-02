// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeRelStandardText } from "./caTypeRelStandardText.component";

  name: "app.catype.catyperelations.catyperelstandardtext",
  url: "/catyperelstandardtext",
  component: CaTypeRelStandardText
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catyperelstandardtext',
//   loadComponent: () => import('./catyperelstandardtext.component').then(m => m.CaTypeRelStandardText),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catyperelstandardtext']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeRelStandardText')]);