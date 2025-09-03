// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ReorderPoint} from './reorderPoint.component';

  name: "app.codemaintenance.reorderpoint";
  url: "/reorderpoint";
  component: ReorderPoint
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'reorderpoint',
//   loadComponent: () => import('./reorderpoint.component').then(m => m.ReorderPoint),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/reorderpoint']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('reorderPoint')]);