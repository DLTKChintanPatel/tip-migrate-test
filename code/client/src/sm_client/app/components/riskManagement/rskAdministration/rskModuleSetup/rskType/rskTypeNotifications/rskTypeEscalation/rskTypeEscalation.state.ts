// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeEscalationComponent } from "./rskTypeEscalation.component";

  name: "app.rsktype.rsktypenotifications.rsktypeescalation";
  url: "/rsktypeescalation";
  component: RskTypeEscalationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktypeescalation',
//   loadComponent: () => import('./rsktypeescalation.component').then(m => m.RskTypeEscalationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktypeescalation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeEscalation')]);