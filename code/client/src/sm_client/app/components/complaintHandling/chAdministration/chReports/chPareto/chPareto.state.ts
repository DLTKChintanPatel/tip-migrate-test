// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChPareto } from "./chPareto.component";

  name: "app.chreports.chpareto",
  url: "/chpareto",
  component: ChPareto,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chpareto',
//   loadComponent: () => import('./chpareto.component').then(m => m.ChPareto),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chpareto']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chPareto')]);