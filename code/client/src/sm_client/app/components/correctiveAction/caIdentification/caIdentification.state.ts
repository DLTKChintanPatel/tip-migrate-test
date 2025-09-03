// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaIdentificationComponent } from "./caIdentification.component";

  name: "app.correctiveaction.caidentification",
  url: "/caidentification",
  component: CaIdentificationComponent;
  params: {
    "caParams":                       null,
    "caType":                         null,   //Used on create of new CA
    "amIdentificationParams":         null,
    "casn":                           null,
    "caReturnState":                  null,
    "isCreateFromOtherMod":           false,
    "caDataInfo":                     null,
    "fromModule":                     null,
    "caReturnStateCasn":              null,
    "goToApprovals":                  false,
    "flowOverItemMasterDataSegments": false,
    "stateToReturnFromParent":        null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caidentification',
//   loadComponent: () => import('./caidentification.component').then(m => m.CaIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caIdentification')]);