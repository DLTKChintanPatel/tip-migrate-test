// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmSpecificCriteria} from './amSpecificCriteria.component';

  name: "app.amspecificcriteria",
  url: "/amspecificcriteria",
  component: AmSpecificCriteria;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amspecificcriteria',
//   loadComponent: () => import('./amspecificcriteria.component').then(m => m.AmSpecificCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amspecificcriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amSpecificCriteria')]);