// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaType } from './caType.component';

  name: "app.catype";
  url: "/catype";
  component: CaType,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catype',
//   loadComponent: () => import('./catype.component').then(m => m.CaType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caType')]);