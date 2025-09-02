// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskProcessingComponent } from "src/sm_client/app/components/riskManagement/rskProcessing/rskProcessing.component";

  name: "app.rsktype.rsktypeuiconfig.rskprocessing",
  url: "/rskprocessing",
  component: RskProcessingComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskprocessing',
//   loadComponent: () => import('./rsktypeuiconfigrskprocessing.component').then(m => m.RskProcessingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskprocessing']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeUiConfigRskProcessing')]);