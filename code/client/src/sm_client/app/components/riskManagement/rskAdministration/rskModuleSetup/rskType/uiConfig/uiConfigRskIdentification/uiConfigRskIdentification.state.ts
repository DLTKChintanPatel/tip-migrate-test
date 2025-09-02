// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskIdentificationComponent } from "src/sm_client/app/components/riskManagement/rskIdentification/rskIdentification.component";

  name: "app.rsktype.rsktypeuiconfig.rskidentification",
  url: "/rskidentification",
  component: RskIdentificationComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskidentification',
//   loadComponent: () => import('./rsktypeuiconfigrskidentification.component').then(m => m.RskIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeUiConfigRskIdentification')]);