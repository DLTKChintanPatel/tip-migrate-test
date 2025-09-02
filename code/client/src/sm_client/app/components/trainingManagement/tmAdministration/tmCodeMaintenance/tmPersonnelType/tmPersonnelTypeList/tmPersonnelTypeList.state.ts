// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmPersonnelTypeList} from './tmPersonnelTypeList.component';

  name: "app.trainingmanagement.tmpersonneltype.tmpersonneltypelist",
  url: "/tmPersonnelTypelist",
  component: TmPersonnelTypeList
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmPersonnelTypelist',
//   loadComponent: () => import('./tmpersonneltypelist.component').then(m => m.TmPersonnelTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmPersonnelTypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TmPersonnelTypeList')]);