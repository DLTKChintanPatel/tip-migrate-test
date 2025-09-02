// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskClosureComponent } from "src/sm_client/app/components/riskManagement/rskClosure/rskClosure.component";

  name: "app.rsktype.rsktypeuiconfig.rskclosure",
  url: "/rskclosure",
  component: RskClosureComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskclosure',
//   loadComponent: () => import('./rsktypeuiconfigrskclosure.component').then(m => m.RskClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeUiConfigRskClosure')]);