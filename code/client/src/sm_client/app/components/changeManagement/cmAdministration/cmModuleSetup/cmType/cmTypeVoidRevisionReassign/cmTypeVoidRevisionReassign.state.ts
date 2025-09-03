// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CmTypeVoidRevisionReassignComponent } from "./cmTypeVoidRevisionReassign.component";

  name: "app.cmtype.cmtypevoidrevisionreassign",
  url: "/cmtypevoidrevisionreassign",
  component: CmTypeVoidRevisionReassignComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cmtypevoidrevisionreassign',
//   loadComponent: () => import('./cmtypevoidrevisionreassigns.component').then(m => m.CmTypeVoidRevisionReassignComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cmtypevoidrevisionreassign']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('cmTypeVoidRevisionReassigns')]);