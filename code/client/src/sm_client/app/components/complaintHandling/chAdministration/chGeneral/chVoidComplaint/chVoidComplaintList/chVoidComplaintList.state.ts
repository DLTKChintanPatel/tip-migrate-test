// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChVoidComplaintList} from './chVoidComplaintList.component';

  name: "app.chvoidcomplaint.chvoidcomplaintlist";
  url: "/chvoidcomplaintlist";
  component: ChVoidComplaintList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chvoidcomplaintlist',
//   loadComponent: () => import('./chvoidcomplaintlist.component').then(m => m.ChVoidComplaintList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chvoidcomplaintlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chVoidComplaintList')]);