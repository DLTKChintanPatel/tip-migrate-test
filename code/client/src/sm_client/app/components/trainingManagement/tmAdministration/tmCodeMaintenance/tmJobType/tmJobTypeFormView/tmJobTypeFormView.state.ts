// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmJobTypeFormView} from './tmJobTypeFormView.component';

  name: "app.trainingmanagement.tmjobtype.tmjobtypeformview",
  url: "/tmjobtypeformview",
  component: TmJobTypeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmjobtypeformview',
//   loadComponent: () => import('./tmjobtypeformview.component').then(m => m.TmJobTypeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmjobtypeformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmJobTypeFormView')]);