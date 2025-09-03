// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaVoid} from './caVoid.component';

  name: "app.cavoid",
  url: "/cavoid",
  component: CaVoid;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cavoid',
//   loadComponent: () => import('./cavoid.component').then(m => m.CaVoid),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cavoid']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caVoid')]);