// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeUiConfigComponent } from "./chTypeUiConfig.component";

  name: "app.chtype.chtypeuiconfig";
  url: "/chtypeuiconfig";
  component: ChTypeUiConfigComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtypeuiconfig',
//   loadComponent: () => import('./chtypeuiconfig.component').then(m => m.ChTypeUiConfigComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtypeuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeUiConfig')]);