// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmTrainingMethodQuery} from './tmTrainingMethodQuery.component';

  name: "app.codemaintenance.tmtrainingmethod.tmtrainingmethodquery",
  url: "/tmtrainingmethodquery",
  component: TmTrainingMethodQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmtrainingmethodquery',
//   loadComponent: () => import('./tmtrainingmethodquery.component').then(m => m.TmTrainingMethodQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmtrainingmethodquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmTrainingMethodQuery')]);