// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaActionHistoryComponent } from "./caActionHistory.component";

  name: "app.correctiveaction.caactionhistory",
  url: "/caactionhistory",
  component: CaActionHistoryComponent;
  params: {
    "reverse":        false
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caactionhistory',
//   loadComponent: () => import('./caactionhistory.component').then(m => m.CaActionHistoryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caactionhistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('CaActionHistory')]);