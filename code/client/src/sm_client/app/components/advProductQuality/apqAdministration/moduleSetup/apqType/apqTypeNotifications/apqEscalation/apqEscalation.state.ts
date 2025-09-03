// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApqEscalation} from './apqEscalation.component';

  name: "app.apqtype.apqtypenotifications.apqtypeescalation",
  url: "/apqtypeescalation",
  component: ApqEscalation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtypeescalation',
//   loadComponent: () => import('./apqescalation.component').then(m => m.ApqEscalation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtypeescalation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqEscalation')]);