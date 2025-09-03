// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpInspectComponent } from "./ipInspect.component";

  name: "app.ipinspect";
  url: "/ipinspect";
  component: IpInspectComponent,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipinspect',
//   loadComponent: () => import('./ipinspect.component').then(m => m.IpInspectComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipinspect'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipInspect')])