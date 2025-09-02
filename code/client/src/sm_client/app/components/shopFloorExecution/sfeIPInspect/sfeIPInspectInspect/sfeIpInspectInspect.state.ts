// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectInspect } from "../../../ipInspect/ipInspectInspect/ipInspectInspect.component";

  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectinspect',
  url:  '/sfeipinspectinspect',
  component: IpInspectInspect,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeipinspectinspect',
//   loadComponent: () => import('./sfeipinspectinspect.component').then(m => m.IpInspectInspect),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeipinspectinspect']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeIpInspectInspect')]);