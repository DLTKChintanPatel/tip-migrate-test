// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeClosureComponent } from "src/sm_client/app/components/failureModeEffects/fmeClosure/fmeClosure.component";

  name: "app.fmetype.fmetypeuiconfig.fmeclosure";
  url: "/fmeclosure";
  component: FmeClosureComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeclosure',
//   loadComponent: () => import('./fmetypeuiconfigfmeclosure.component').then(m => m.FmeClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeUiConfigFmeClosure')]);