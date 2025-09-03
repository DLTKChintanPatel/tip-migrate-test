// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcActionHistoryComponent } from "./ncActionHistory.component";

  name: "app.nonconformance.ncactionhistory",
  url: "/ncactionhistory",
  component: NcActionHistoryComponent;
  params: {
    "reverse":        false
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncactionhistory',
//   loadComponent: () => import('./ncactionhistory.component').then(m => m.NcActionHistoryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncactionhistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NcActionHistory')]);