// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {General} from './general.component';

  name: "app.riparameters.sampling.general";
  url: "/general";
  component: General
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'general',
//   loadComponent: () => import('./general.component').then(m => m.General),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/general']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('general')]);