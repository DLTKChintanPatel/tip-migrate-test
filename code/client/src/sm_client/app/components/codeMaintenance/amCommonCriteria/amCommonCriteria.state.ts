// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmCommonCriteria} from './amCommonCriteria.component';

  name: "app.amcommoncriteria";
  url: "/amcommoncriteria";
  component: AmCommonCriteria,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommoncriteria',
//   loadComponent: () => import('./amcommoncriteria.component').then(m => m.AmCommonCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommoncriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amCommonCriteria')]);