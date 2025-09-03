// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqTypeRelations } from './apqTypeRelations.component';

  name: "app.apqtype.apqtyperelations";
  url: "/apqtyperelations";
  component: ApqTypeRelations,
  abstract: true
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtyperelations',
//   loadComponent: () => import('./apqtyperelations.component').then(m => m.ApqTypeRelations),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtyperelations']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeRelations')]);