// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmTrainingTypeList} from './tmTrainingTypeList.component';

  name: "app.codemaintenance.tmtrainingtype.tmtrainingtypelist";
  url: "/tmtrainingtypelist";
  component: TmTrainingTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmtrainingtypelist',
//   loadComponent: () => import('./tmtrainingtypelist.component').then(m => m.TmTrainingTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmtrainingtypelist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmTrainingTypeList')])