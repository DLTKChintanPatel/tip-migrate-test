// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaDiscrepancyComponent } from "./caDiscrepancy.component";

  name: "app.correctiveaction.cadiscrepancy",
  url: "/cadiscrepancy",
  component: CaDiscrepancyComponent,
  params: {
    "autoDisplayPopup82": false,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cadiscrepancy',
//   loadComponent: () => import('./cadiscrepancy.component').then(m => m.CaDiscrepancyComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cadiscrepancy']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caDiscrepancy')]);