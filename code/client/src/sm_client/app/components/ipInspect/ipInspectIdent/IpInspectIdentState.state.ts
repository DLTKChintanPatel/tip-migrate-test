// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IpInspectIdent} from "./ipInspectIdent.component";

export const IpInspectIdentState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.ipinspectident",
    url: "/ipinspectident",
    component: IpInspectIdent;
    params: {
        "ipsn": null,
        "stateToReturn": null,
        "sessionSn": null,
        "isInitiating": null
    }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipinspectident',
//   loadComponent: () => import('./ipinspectident.component').then(m => m.IpInspectIdent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipinspectident'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('IpInspectIdent')])