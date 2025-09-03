// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeProcessingComponent } from "src/sm_client/app/components/failureModeEffects/fmeProcessing/fmeProcessing.component";

  name: "app.fmetype.fmetypeuiconfig.fmeprocessing";
  url: "/fmeprocessing";
  component: FmeProcessingComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeprocessing',
//   loadComponent: () => import('./fmetypeuiconfigfmeprocessing.component').then(m => m.FmeProcessingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeprocessing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeUiConfigFmeProcessing')]);