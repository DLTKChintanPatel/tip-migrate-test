// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectInspect } from "./ipInspectInspect.component";

export const IpInspectInspectState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.ipinspectinspect";
    url: "/ipinspectinspect";
    component: IpInspectInspect
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipinspectinspect',
//   loadComponent: () => import('./ipinspectinspect.component').then(m => m.IpInspectInspect),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipinspectinspect'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('IpInspectInspect')])