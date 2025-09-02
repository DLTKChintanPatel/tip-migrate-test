// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmClosureComponent } from "src/sm_client/app/components/changeManagement/cmClosure/cmClosure.component";

  name: "app.cmtype.cmtypeuiconfig.cmclosure",
  url: "/cmclosure",
  component: CmClosureComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmclosure',
//   loadComponent: () => import('./cmtypeuiconfigcmclosure.component').then(m => m.CmClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeUiConfigCmClosure')]);