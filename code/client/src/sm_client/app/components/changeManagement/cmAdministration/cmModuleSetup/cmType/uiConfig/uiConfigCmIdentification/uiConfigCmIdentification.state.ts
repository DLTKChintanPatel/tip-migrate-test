// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmIdentificationComponent } from "src/sm_client/app/components/changeManagement/cmIdentification/cmIdentification.component";

  name: "app.cmtype.cmtypeuiconfig.cmidentification",
  url: "/cmidentification",
  component: CmIdentificationComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmidentification',
//   loadComponent: () => import('./cmtypeuiconfigcmidentification.component').then(m => m.CmIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeUiConfigCmIdentification')]);