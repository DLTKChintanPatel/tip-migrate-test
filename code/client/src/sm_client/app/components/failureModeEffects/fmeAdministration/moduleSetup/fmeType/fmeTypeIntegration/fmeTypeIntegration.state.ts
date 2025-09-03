// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeIntegrationComponent } from "./fmeTypeIntegration.component";

    name: 'app.fmetype.fmetypeintegration';
    url: '/fmetypeintegration';
    component: FmeTypeIntegrationComponent
}
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetypeintegration',
//   loadComponent: () => import('./fmetypeintegration.component').then(m => m.FmeTypeIntegrationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetypeintegration']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeIntegration')]);