// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcIdentificationComponent } from "../../../nonconformance/ncIdentification/ncIdentification.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfencidentification',
  url:  '/sfencidentification',
  component: NcIdentificationComponent,
  params:   {
        "ncType":               null,   //Used on create of new NC
        "ncsn":                 null,
        "ncData":               null,
        "stateToReturn":        null,
        "fromModule":           null,
        "ncDataInfo":           null,
        "isCreateFromOtherMod": false, 
        "fromPartSerialModal": false,
        // ncCreateObj : null, //This parameter is used to pass the current state of the ncCreate controller.
        // The original intent was to save the current state of ncCreate screen across multiple screens within the create workflow.
        // nonconformanceListDto: null,      //This parameter is intended to be used to pull or create a new Nonconformance.
        // ncSerial: [],
        // fromStateData: null,    //Stores the state of IP Criteria Select for multiple generation of NC from IP looping.
        // fromState: null,
    }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfencidentification',
//   loadComponent: () => import('./sfencidentification.component').then(m => m.NcIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfencidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcIdentification')]);