// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeNotificationsComponent } from "./fmeTypeNotifications.component";

    name: 'app.fmetype.fmetypenotifications',
    url: '/fmetypenotifications',
    component: FmeTypeNotificationsComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetypenotifications',
//   loadComponent: () => import('./fmetypenotifications.component').then(m => m.FmeTypeNotificationsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetypenotifications']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeNotifications')]);