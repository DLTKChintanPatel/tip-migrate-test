// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmTrainingType} from './tmTrainingType.component';

  name: "app.codemaintenance.tmtrainingtype",
  url: "/tmtrainingtype",
  component: TmTrainingType,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmtrainingtype',
//   loadComponent: () => import('./tmtrainingtype.component').then(m => m.TmTrainingType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmtrainingtype'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmTrainingType')])