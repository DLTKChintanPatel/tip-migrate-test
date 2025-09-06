// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FirstPassYield} from './firstPassYield.component';

  name: "app.firstpassyield",
  url: "/firstpassyield",
  component: FirstPassYield,
  abstract: false
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'firstpassyield',
//   loadComponent: () => import('./firstpassyield.component').then(m => m.FirstPassYield),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/firstpassyield'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('firstPassYield')])