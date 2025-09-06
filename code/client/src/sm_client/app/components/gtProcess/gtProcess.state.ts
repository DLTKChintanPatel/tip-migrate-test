// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {GtProcess} from './gtProcess.component';

  name: "app.gtprocess",
  url: "/gtprocess",
  params: {
    "accessType": null,
  },
  component: GtProcess,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'gtprocess',
//   loadComponent: () => import('./gtProcess.component').then(m => m.GtProcess),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/gtprocess'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('gtProcess')])