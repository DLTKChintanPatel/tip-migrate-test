// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SmStatusUpdateComponent } from "./smStatusUpdate.component";

  name: "app.suppliermaster.smstatusupdate",
  url: "/smstatusupdate",
  component: SmStatusUpdateComponent,
  params: {
    "data" : null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'smstatusupdate',
//   loadComponent: () => import('./smstatusupdate.component').then(m => m.SmStatusUpdateComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/smstatusupdate']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('smStatusUpdate')]);