// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmEscalation} from './amEscalation.component';

  name: "app.amescalation";
  url: "/amescalation";
  component: AmEscalation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amescalation',
//   loadComponent: () => import('./amescalation.component').then(m => m.AmEscalation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amescalation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amEscalation')]);