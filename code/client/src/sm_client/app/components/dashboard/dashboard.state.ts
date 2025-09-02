// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state (preserved for reference):
/*
import { DashboardComponent } from './dashboard.component';

    name: 'app.dashboard',
    url: '/dashboard',
    component: DashboardComponent,
};
*/

// Angular Router equivalent:
// {
//   path: 'dashboard',
//   loadComponent: () => import('./dashboard.component').then(m => m.DashboardComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/app/dashboard']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('app.dashboard')]);
