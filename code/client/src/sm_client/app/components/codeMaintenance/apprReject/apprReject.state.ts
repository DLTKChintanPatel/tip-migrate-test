// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { ApprReject } from './apprReject.component'

  name: "app.codemaintenance.apprreject",
  url: "/apprreject",
  component: ApprReject;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apprreject',
//   loadComponent: () => import('./apprreject.component').then(m => m.ApprReject),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apprreject'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ApprReject')])