// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { TmPersonnelType } from './tmPersonnelType.component'

  name: "app.trainingmanagement.tmpersonneltype",
  url: "/tmpersonneltype",
  component: TmPersonnelType;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmpersonneltype',
//   loadComponent: () => import('./tmpersonneltype.component').then(m => m.TmPersonnelType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmpersonneltype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TmPersonnelType')]);