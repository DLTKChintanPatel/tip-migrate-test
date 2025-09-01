// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {GtProcessToolCriteria} from './gtProcessToolCriteria.component';

  name: "app.gtprocess.gtprocesstoolcriteria",
  url: '/gtprocesstoolcriteria',
  component: GtProcessToolCriteria
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'gtprocesstoolcriteria',
//   loadComponent: () => import('./gtprocesstoolcriteria.component').then(m => m.GtProcessToolCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/gtprocesstoolcriteria'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('gtProcessToolCriteria')])