// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AcWorkDay} from './acWorkDay.component';

  name: "app.accesscontrol.acworkday",
  url: "/acworkday",
  component: AcWorkDay,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acworkday',
//   loadComponent: () => import('./acworkday.component').then(m => m.AcWorkDay),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acworkday']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acWorkDay')]);