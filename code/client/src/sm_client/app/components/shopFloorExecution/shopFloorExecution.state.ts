// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ShopFloorExecutionComponent } from "./shopFloorExecution.component";

  name: "app.shopfloorexecution";
  url: "/shopfloorexecution";
  component: ShopFloorExecutionComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'shopfloorexecution',
//   loadComponent: () => import('./shopfloorexecution.component').then(m => m.ShopFloorExecutionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/shopfloorexecution']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('shopFloorExecution')]);