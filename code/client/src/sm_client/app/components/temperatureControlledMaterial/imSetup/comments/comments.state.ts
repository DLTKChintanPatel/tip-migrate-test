// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Comments} from './comments.component';

    name: "app.imsetup.comments",
    url: "/comments",
    component: Comments
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'comments',
//   loadComponent: () => import('./comments.component').then(m => m.Comments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/comments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('comments')]);