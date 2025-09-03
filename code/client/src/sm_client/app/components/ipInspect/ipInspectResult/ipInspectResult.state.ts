// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {IpInspectResultComponent} from "./ipInspectResult.component";

export const IpInspectResultState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.ipinspectresult";
    url: "/ipinspectresult";
    component: IpInspectResultComponent,
    params: {
      "ncsn": null,
      "ncNumber": null,
      "ncStatus": null,
      "isHistoryModalOpen": false
    }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipinspectresult',
//   loadComponent: () => import('./ipinspectresult.component').then(m => m.IpInspectResultComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipinspectresult'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('IpInspectResult')])