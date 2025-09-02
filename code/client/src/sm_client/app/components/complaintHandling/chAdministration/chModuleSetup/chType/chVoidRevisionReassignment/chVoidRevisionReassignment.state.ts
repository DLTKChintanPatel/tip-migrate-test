// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChVoidRevisionReassignmentComponent } from "./chVoidRevisionReassignment.component";

    name: 'app.chtype.chvoidrevisionreassignment',
    url: '/chvoidrevisionreassignment',
    component: ChVoidRevisionReassignmentComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chvoidrevisionreassignment',
//   loadComponent: () => import('./chvoidrevisionreassignment.component').then(m => m.ChVoidRevisionReassignmentComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chvoidrevisionreassignment']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chVoidRevisionReassignment')]);