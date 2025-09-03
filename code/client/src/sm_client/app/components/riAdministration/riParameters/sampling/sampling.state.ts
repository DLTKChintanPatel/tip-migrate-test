// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Sampling} from './sampling.component';

  name: "app.riparameters.sampling",
  url: "/sampling",
  component: Sampling
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sampling',
//   loadComponent: () => import('./sampling.component').then(m => m.Sampling),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sampling']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sampling')]);