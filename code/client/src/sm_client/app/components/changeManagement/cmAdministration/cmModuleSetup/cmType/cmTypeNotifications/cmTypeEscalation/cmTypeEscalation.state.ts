// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeEscalationComponent } from "./cmTypeEscalation.component";

  name: "app.cmtype.cmtypenotifications.cmtypeescalation",
  url: "/cmtypeescalation",
  component: CmTypeEscalationComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypeescalation',
//   loadComponent: () => import('./cmtypeescalation.component').then(m => m.CmTypeEscalationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypeescalation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeEscalation')]);