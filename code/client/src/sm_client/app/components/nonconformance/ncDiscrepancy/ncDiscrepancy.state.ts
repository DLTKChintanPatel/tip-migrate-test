// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcDiscrepancyComponent } from "./ncDiscrepancy.component";

  name: "app.nonconformance.ncdiscrepancy",
  url: "/ncdiscrepancy",
  component: NcDiscrepancyComponent,
  params: {
    "ncData":             null,
    "autoDisplayPopup75": false,
    "reverse":            false,
    "currentNumber":      null,
    "stateToReturn":      null,
    "autoDisplayPopup84": false,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncdiscrepancy',
//   loadComponent: () => import('./ncdiscrepancy.component').then(m => m.NcDiscrepancyComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncdiscrepancy']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NcDiscrepancy')]);