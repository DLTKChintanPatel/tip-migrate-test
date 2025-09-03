// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeIdentificationComponent } from "src/sm_client/app/components/failureModeEffects/fmeIdentification/fmeIdentification.component";

  name: "app.fmetype.fmetypeuiconfig.fmeidentification";
  url: "/fmeidentification";
  component: FmeIdentificationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeidentification',
//   loadComponent: () => import('./fmetypeuiconfigfmeidentification.component').then(m => m.FmeIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeUiConfigFmeIdentification')]);