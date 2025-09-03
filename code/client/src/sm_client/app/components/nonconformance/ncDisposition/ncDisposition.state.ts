// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcDispositionComponent } from "./ncDisposition.component";

  name: "app.nonconformance.ncdisposition";
  url: "/ncdisposition";
  component: NcDispositionComponent,
  params: {
    "reverse":       false,
    "currentNumber": null,
    "ncsn":          null,
    "autoDisplayPopup84": false,
    "stateToReturn":        null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncdisposition',
//   loadComponent: () => import('./ncdisposition.component').then(m => m.NcDispositionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncdisposition']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NcDisposition')]);