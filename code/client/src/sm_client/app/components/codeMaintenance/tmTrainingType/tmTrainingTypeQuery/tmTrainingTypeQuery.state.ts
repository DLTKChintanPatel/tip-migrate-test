// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmTrainingTypeQuery} from './tmTrainingTypeQuery.component';

  name: "app.codemaintenance.tmtrainingtype.tmtrainingtypequery",
  url: "/tmtrainingtypequery",
  component: TmTrainingTypeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmtrainingtypequery',
//   loadComponent: () => import('./tmtrainingtypequery.component').then(m => m.TmTrainingTypeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmtrainingtypequery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmTrainingTypeQuery')])