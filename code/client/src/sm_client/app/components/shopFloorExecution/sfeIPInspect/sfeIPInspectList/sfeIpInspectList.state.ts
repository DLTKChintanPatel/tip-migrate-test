// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectListComponent } from "../../../ipInspect/ipInspectList/ipInspectList.component";

  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectlist',
  url:  '/sfeipinspectlist',
  component: IpInspectListComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeipinspectlist',
//   loadComponent: () => import('./sfeipinspectlist.component').then(m => m.IpInspectListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeipinspectlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeIpInspectList')]);