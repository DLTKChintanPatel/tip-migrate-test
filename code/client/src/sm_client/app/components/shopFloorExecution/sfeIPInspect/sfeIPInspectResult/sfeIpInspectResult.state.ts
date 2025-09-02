// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectResultComponent } from "../../../ipInspect/ipInspectResult/ipInspectResult.component";

  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectresult',
  url:  '/sfeipinspectresult',
  component: IpInspectResultComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeipinspectresult',
//   loadComponent: () => import('./sfeipinspectresult.component').then(m => m.IpInspectResultComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeipinspectresult']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeIpInspectResult')]);