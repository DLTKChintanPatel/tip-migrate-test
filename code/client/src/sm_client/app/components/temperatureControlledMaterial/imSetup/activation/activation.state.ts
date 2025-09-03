// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Activation} from './activation.component';

    name: "app.imsetup.activation",
    url: "/activation",
    component: Activation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'activation',
//   loadComponent: () => import('./activation.component').then(m => m.Activation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/activation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('activation')]);