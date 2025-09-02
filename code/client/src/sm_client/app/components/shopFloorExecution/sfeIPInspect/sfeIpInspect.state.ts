// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectComponent } from "../../ipInspect/ipInspect.component";

  name: 'app.shopfloorexecution.sfeipinspect',
  url:  '/sfeipinspect',
  component: IpInspectComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeipinspect',
//   loadComponent: () => import('./sfeipinspect.component').then(m => m.IpInspectComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeipinspect']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeIpInspect')]);