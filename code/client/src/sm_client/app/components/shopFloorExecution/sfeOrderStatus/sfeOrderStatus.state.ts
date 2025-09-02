// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SfeOrderStatusComponent } from "./sfeOrderStatus.component";

  name: 'app.shopfloorexecution.sfeorderstatus',
  url:  '/sfeorderstatus',
  component: SfeOrderStatusComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeorderstatus',
//   loadComponent: () => import('./sfeorderstatus.component').then(m => m.SfeOrderStatusComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeorderstatus']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeOrderStatus')]);