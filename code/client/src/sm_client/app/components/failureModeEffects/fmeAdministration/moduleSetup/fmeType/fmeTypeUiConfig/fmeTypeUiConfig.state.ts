// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeUiConfigComponent } from './fmeTypeUiConfig.component';

  name: "app.fmetype.fmetypeuiconfig";
  url: "/fmetypeuiconfig";
  component: FmeTypeUiConfigComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetypeuiconfig',
//   loadComponent: () => import('./fmetypeuiconfig.component').then(m => m.FmeTypeUiConfigComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetypeuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeUiConfig')]);