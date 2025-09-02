// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaVoidList} from './caVoidList.component';

  name: "app.cavoid.cavoidlist",
  url: "/cavoidlist",
  component: CaVoidList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cavoidlist',
//   loadComponent: () => import('./cavoidlist.component').then(m => m.CaVoidList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cavoidlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caVoidList')]);