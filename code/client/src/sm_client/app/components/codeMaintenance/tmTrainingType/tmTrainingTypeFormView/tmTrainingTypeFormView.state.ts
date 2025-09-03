// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmTrainingTypeFormView} from './tmTrainingTypeFormView.component';

  name: "app.codemaintenance.tmtrainingtype.tmtrainingtypeformview";
  url: "/tmtrainingtypeformview";
  component: TmTrainingTypeFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmtrainingtypeformview',
//   loadComponent: () => import('./tmtrainingtypeformview.component').then(m => m.TmTrainingTypeFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmtrainingtypeformview'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmTrainingTypeFormView')])