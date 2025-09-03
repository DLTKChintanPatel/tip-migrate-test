// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectIdent } from "../../../ipInspect/ipInspectIdent/ipInspectIdent.component";

  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectident',
  url:  '/sfeipinspectident',
  component: IpInspectIdent;
  params: {
      "ipsn": null,
      "stateToReturn": null,
      "sessionSn": null,
      "isInitiating": null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeipinspectident',
//   loadComponent: () => import('./sfeipinspectident.component').then(m => m.IpInspectIdent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeipinspectident']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeIpInspectIdent')]);