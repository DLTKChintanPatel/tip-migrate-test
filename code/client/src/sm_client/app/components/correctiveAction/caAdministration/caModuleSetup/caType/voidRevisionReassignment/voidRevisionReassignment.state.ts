// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeVoidRevisionReassignment } from "./voidRevisionReassignment.component";

  name: "app.catype.voidrevisionreassignment";
  url: "/voidrevisionreassignment";
  component: CaTypeVoidRevisionReassignment
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'voidrevisionreassignment',
//   loadComponent: () => import('./catypevoidrevisionreassignment.component').then(m => m.CaTypeVoidRevisionReassignment),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/voidrevisionreassignment']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeVoidRevisionReassignment')]);