// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmTypeActivationComponent } from "./amTypeActivation.component";

    name: 'app.amtype.amtypeactivation',
    url: '/amtypeactivation',
    component: AmTypeActivationComponent
}
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amtypeactivation',
//   loadComponent: () => import('./amtypeactivation.component').then(m => m.AmTypeActivationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amtypeactivation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amTypeActivation')]);