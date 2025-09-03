// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TitleOccupation} from './titleOccupation.component';

  name: "app.codemaintenance.titleoccupation";
  url: "/titleoccupation";
  component: TitleOccupation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'titleoccupation',
//   loadComponent: () => import('./titleoccupation.component').then(m => m.TitleOccupation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/titleoccupation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('titleOccupation')]);