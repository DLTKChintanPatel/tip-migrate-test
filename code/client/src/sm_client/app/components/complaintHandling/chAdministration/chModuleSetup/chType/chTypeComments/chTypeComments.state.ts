// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeCommentsComponent } from "./chTypeComments.component";

    name: 'app.chtype.chtypecomments',
    url: '/chtypecomments',
    component: ChTypeCommentsComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtypecomments',
//   loadComponent: () => import('./chtypecomments.component').then(m => m.ChTypeCommentsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtypecomments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeComments')]);