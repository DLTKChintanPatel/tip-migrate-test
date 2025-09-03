// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcIdentificationComponent } from "./ncIdentification.component";

  name: "app.nonconformance.ncidentification",
  url: "/ncidentification",
  component: NcIdentificationComponent;
  params: {
    "ncType":               null,   //Used on create of new NC
    "ncsn":                 null,
    "stateToReturn":        null,
    "reverse":              false,
    "isCreateFromOtherMod": false,
    "ncDataInfo":           null,
    "fromModule":           null,
    "parentncsn":           null,
    "goToApprovals":        false,
    "fromPartSerialModal": false,
    "isHistoryModalOpen":   false, 
    "ncCreatingFromCH":  false
  }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncidentification',
//   loadComponent: () => import('./ncidentification.component').then(m => m.NcIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncIdentification')]);