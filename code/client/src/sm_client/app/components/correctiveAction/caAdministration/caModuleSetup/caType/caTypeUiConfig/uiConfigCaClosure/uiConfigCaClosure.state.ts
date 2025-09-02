// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaClosureComponent } from "../../../../../caClosure/caClosure.component";

  name: "app.catype.catypeuiconfig.caclosure",
  url: "/caclosure",
  component: CaClosureComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caclosure',
//   loadComponent: () => import('./catypeuiconfigcaclosure.component').then(m => m.CaClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeUiConfigCaClosure')]);