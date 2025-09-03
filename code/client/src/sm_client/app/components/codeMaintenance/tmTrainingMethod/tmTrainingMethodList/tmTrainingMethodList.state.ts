// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmTrainingMethodList} from './tmTrainingMethodList.component';

  name: "app.codemaintenance.tmtrainingmethod.tmtrainingmethodlist";
  url: "/tmtrainingmethodlist";
  component: TmTrainingMethodList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmtrainingmethodlist',
//   loadComponent: () => import('./tmtrainingmethodlist.component').then(m => m.TmTrainingMethodList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmtrainingmethodlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmTrainingMethodList')]);